import express, { Request, Response } from 'express';
import cors from 'cors';
import type { Warehouse, Rack, Item, Position, PalletMovement } from './types/warehouse';

const app = express();
const PORT = 3001;

app.use(cors());
app.use(express.json());

// Helper function to generate items for a rack
function generateRackItems(
  rackId: string,
  itemStartIndex: number,
  itemCount: number,
  seedOffset: number
): Item[] {
  const items: Item[] = [];
  const productNames = [
    'Product A', 'Product B', 'Product C', 'Product D', 'Product E',
    'Product F', 'Product G', 'Product H', 'Product I', 'Product J',
    'Product K', 'Product L', 'Product M', 'Product N', 'Product O',
    'Product P', 'Product Q', 'Product R', 'Product S', 'Product T'
  ];

  const rackWidth = 30; // positions along length
  const rackHeight = 10; // layers
  const rackDepth = 3; // positions deep

  // Use a seeded random function to ensure consistent distribution
  let seed = 12345 + seedOffset;
  const random = () => {
    seed = (seed * 9301 + 49297) % 233280;
    return seed / 233280;
  };

  // Generate items with random grid positions
  // Position format: "layer.position.depth" (e.g., "3.5.2")
  const usedPositions = new Set<string>();

  for (let i = 0; i < itemCount; i++) {
    let layer: number, position: number, depth: number;
    let positionKey: string;

    // Find an unused position
    do {
      layer = Math.floor(random() * rackHeight); // 0-9
      position = Math.floor(random() * rackWidth); // 0-29
      depth = Math.floor(random() * rackDepth); // 0-2
      positionKey = `${layer}.${position}.${depth}`;
    } while (usedPositions.has(positionKey) && usedPositions.size < rackHeight * rackWidth * rackDepth);

    usedPositions.add(positionKey);

    items.push({
      id: `${rackId}-item-${String(itemStartIndex + i).padStart(3, '0')}`,
      name: productNames[(itemStartIndex + i - 1) % productNames.length],
      quantity: Math.floor(random() * 100) + 10,
      position: positionKey
    });
  }

  return items;
}

// Mock warehouse data
const mockWarehouse: Warehouse = {
  id: 'warehouse-001',
  name: 'Main Distribution Center',
  dimensions: {
    width: 150,
    height: 15,
    depth: 120
  },
  racks: [
    {
      id: 'rack-001',
      position: { x: 50, y: 0, z: 20 },
      dimensions: { width: 30, height: 10, depth: 3 },
      items: generateRackItems('rack-001', 1, 100, 0)
    },
    {
      id: 'rack-002',
      position: { x: 50, y: 0, z: 30 },
      dimensions: { width: 30, height: 10, depth: 3 },
      items: generateRackItems('rack-002', 101, 100, 1000)
    },
    {
      id: 'rack-003',
      position: { x: 50, y: 0, z: 40 },
      dimensions: { width: 30, height: 10, depth: 3 },
      items: generateRackItems('rack-003', 201, 100, 2000)
    },
    {
      id: 'rack-004',
      position: { x: 50, y: 0, z: 50 },
      dimensions: { width: 30, height: 10, depth: 3 },
      items: generateRackItems('rack-004', 301, 100, 3000)
    },
    {
      id: 'rack-005',
      position: { x: 50, y: 0, z: 60 },
      dimensions: { width: 30, height: 10, depth: 3 },
      items: generateRackItems('rack-005', 401, 100, 4000)
    },
    {
      id: 'rack-006',
      position: { x: 50, y: 0, z: 70 },
      dimensions: { width: 30, height: 10, depth: 3 },
      items: generateRackItems('rack-006', 501, 100, 5000)
    },
    {
      id: 'rack-007',
      position: { x: 50, y: 0, z: 80 },
      dimensions: { width: 30, height: 10, depth: 3 },
      items: generateRackItems('rack-007', 601, 100, 6000)
    },
    {
      id: 'rack-008',
      position: { x: 50, y: 0, z: 90 },
      dimensions: { width: 30, height: 10, depth: 3 },
      items: generateRackItems('rack-008', 701, 100, 7000)
    }
  ],
  aisles: [
    { id: 'aisle-001', start: { x: 0, y: 0, z: 0 }, end: { x: 0, y: 0, z: 30 }, width: 3 },
    { id: 'aisle-002', start: { x: 20, y: 0, z: 0 }, end: { x: 20, y: 0, z: 30 }, width: 3 },
    { id: 'aisle-003', start: { x: 40, y: 0, z: 0 }, end: { x: 40, y: 0, z: 30 }, width: 3 }
  ],
  conveyorBelts: [
    // Main conveyor belt
    {
      id: 'conveyor-main',
      position: { x: 70, y: 0, z: 55 }, // Main conveyor positioned to the side of racks (racks are at x: 50)
      length: 80, // Length along X-axis (perpendicular to racks)
      width: 1.5,
      height: 0.3
    },
    // Smaller perpendicular conveyors between racks connecting to main conveyor
    // Racks are at z: 20, 30, 40, 50, 60, 70, 80, 90
    // These run along X-axis (no rotation) to connect racks to main conveyor
    // Extended to almost touch main conveyor at x: 70
    {
      id: 'conveyor-001',
      position: { x: 50, y: 0, z: 25 }, // Between rack-001 (z: 20) and rack-002 (z: 30), moved further in -X direction
      length: 38, // Extended to almost touch main conveyor
      width: 1.5,
      height: 0.3,
      rotation: 0 // No rotation - runs along X-axis
    },
    {
      id: 'conveyor-002',
      position: { x: 50, y: 0, z: 35 }, // Between rack-002 (z: 30) and rack-003 (z: 40)
      length: 38,
      width: 1.5,
      height: 0.3,
      rotation: 0
    },
    {
      id: 'conveyor-003',
      position: { x: 50, y: 0, z: 45 }, // Between rack-003 (z: 40) and rack-004 (z: 50)
      length: 38,
      width: 1.5,
      height: 0.3,
      rotation: 0
    },
    {
      id: 'conveyor-004',
      position: { x: 50, y: 0, z: 55 }, // Between rack-004 (z: 50) and rack-005 (z: 60)
      length: 38,
      width: 1.5,
      height: 0.3,
      rotation: 0
    },
    {
      id: 'conveyor-005',
      position: { x: 50, y: 0, z: 65 }, // Between rack-005 (z: 60) and rack-006 (z: 70)
      length: 38,
      width: 1.5,
      height: 0.3,
      rotation: 0
    },
    {
      id: 'conveyor-006',
      position: { x: 50, y: 0, z: 75 }, // Between rack-006 (z: 70) and rack-007 (z: 80)
      length: 38,
      width: 1.5,
      height: 0.3,
      rotation: 0
    },
    {
      id: 'conveyor-007',
      position: { x: 50, y: 0, z: 85 }, // Between rack-007 (z: 80) and rack-008 (z: 90)
      length: 38,
      width: 1.5,
      height: 0.3,
      rotation: 0
    }
  ]
};

// API Routes
app.get('/api/warehouse', (_req: Request, res: Response<Warehouse>) => {
  res.json(mockWarehouse);
});

app.get('/api/warehouse/racks', (_req: Request, res: Response<Rack[]>) => {
  res.json(mockWarehouse.racks);
});

app.get('/api/warehouse/racks/:id', (req: Request<{ id: string }>, res: Response<Rack | { error: string }>) => {
  const rack = mockWarehouse.racks.find(r => r.id === req.params.id);
  if (rack) {
    res.json(rack);
  } else {
    res.status(404).json({ error: 'Rack not found' });
  }
});

app.get('/api/warehouse/items', (_req: Request, res: Response<(Item & { rackId: string; rackPosition: Position })[]>) => {
  const allItems = mockWarehouse.racks.flatMap(rack =>
    rack.items.map(item => ({
      ...item,
      rackId: rack.id,
      rackPosition: rack.position
    }))
  );
  res.json(allItems);
});

app.get('/api/warehouse/items/:id', (req: Request<{ id: string }>, res: Response<(Item & { rackId: string; rackPosition: Position }) | { error: string }>) => {
  for (const rack of mockWarehouse.racks) {
    const item = rack.items.find(i => i.id === req.params.id);
    if (item) {
      res.json({
        ...item,
        rackId: rack.id,
        rackPosition: rack.position
      });
      return;
    }
  }
  res.status(404).json({ error: 'Item not found' });
});

// Pallet Movements API - movements from racks to conveyors
let activeMovements: PalletMovement[] = [];
let movementCounter = 0;

// Generate mock movements from rack to nearest conveyor
function generateMockMovement(): PalletMovement | null {
  const racks = mockWarehouse.racks;
  const conveyorBelts = mockWarehouse.conveyorBelts || [];
  const smallConveyors = conveyorBelts.filter(cb => cb.id.startsWith('conveyor-') && cb.id !== 'conveyor-main');

  if (smallConveyors.length === 0) {
    return null; // No conveyors available
  }

  // Pick a random rack
  const fromRack = racks[Math.floor(Math.random() * racks.length)];

  if (!fromRack.items.length) {
    return null; // No items in rack
  }

  // Pick a random pallet from the rack
  const pallet = fromRack.items[Math.floor(Math.random() * fromRack.items.length)];
  const fromPosition = pallet.position || '0.0.0';

  // Find the nearest small conveyor to this rack (based on Z position)
  const nearestConveyor = smallConveyors.reduce((nearest, conv) => {
    if (!nearest) return conv;
    const distNearest = Math.abs(nearest.position.z - fromRack.position.z);
    const distConv = Math.abs(conv.position.z - fromRack.position.z);
    return distConv < distNearest ? conv : nearest;
  }, smallConveyors[0]);

  if (!nearestConveyor) {
    return null;
  }

  movementCounter++;
  return {
    id: `movement-${String(movementCounter).padStart(3, '0')}`,
    palletId: pallet.id,
    fromRackId: fromRack.id,
    fromPosition,
    toConveyorId: nearestConveyor.id,
    status: 'pending',
    estimatedDuration: 5000 + Math.random() * 5000 // 5-10 seconds
  };
}

// Start generating mock movements continuously
setInterval(() => {
  if (activeMovements.length < 20) { // Keep max 20 active movements for more visibility
    const newMovement = generateMockMovement();
    if (newMovement) {
      newMovement.status = 'moving';
      newMovement.startTime = Date.now();
      activeMovements.push(newMovement);

      // Mark as completed after estimated duration
      setTimeout(() => {
        const movement = activeMovements.find(m => m.id === newMovement.id);
        if (movement) {
          movement.status = 'completed';
          // Remove after 1 second
          setTimeout(() => {
            activeMovements = activeMovements.filter(m => m.id !== movement.id);
          }, 1000);
        }
      }, newMovement.estimatedDuration);
    }
  }
}, 1000); // Generate new movement every 1 second for continuous activity

// GET all active movements
app.get('/api/movements', (_req: Request, res: Response<PalletMovement[]>) => {
  res.json(activeMovements);
});

// GET movement by ID
app.get('/api/movements/:id', (req: Request<{ id: string }>, res: Response<PalletMovement | { error: string }>) => {
  const movement = activeMovements.find(m => m.id === req.params.id);
  if (movement) {
    res.json(movement);
  } else {
    res.status(404).json({ error: 'Movement not found' });
  }
});

// POST create new movement (manual trigger)
app.post('/api/movements', (req: Request, res: Response<PalletMovement | { error: string }>) => {
  const { palletId, fromRackId, fromPosition, toConveyorId } = req.body;

  if (!palletId || !fromRackId || !fromPosition || !toConveyorId) {
    res.status(400).json({ error: 'Missing required fields: palletId, fromRackId, fromPosition, toConveyorId' });
    return;
  }

  movementCounter++;
  const movement: PalletMovement = {
    id: `movement-${String(movementCounter).padStart(3, '0')}`,
    palletId,
    fromRackId,
    fromPosition,
    toConveyorId,
    status: 'pending',
    estimatedDuration: 5000 + Math.random() * 5000
  };

  activeMovements.push(movement);
  res.status(201).json(movement);
});

app.listen(PORT, () => {
  console.log(`🚀 Backend server running on http://localhost:${PORT}`);
  console.log(`📦 Available endpoints:`);
  console.log(`   GET /api/warehouse`);
  console.log(`   GET /api/warehouse/racks`);
  console.log(`   GET /api/warehouse/racks/:id`);
  console.log(`   GET /api/warehouse/items`);
  console.log(`   GET /api/warehouse/items/:id`);
  console.log(`   GET /api/movements`);
  console.log(`   GET /api/movements/:id`);
  console.log(`   POST /api/movements`);
});

