import express, { Request, Response } from 'express';
import cors from 'cors';
import type { Warehouse, Rack, Item, Position } from './types/warehouse';

const app = express();
const PORT = 3001;

app.use(cors());
app.use(express.json());

// Mock warehouse data
const mockWarehouse: Warehouse = {
  id: 'warehouse-001',
  name: 'Main Distribution Center',
  dimensions: {
    width: 50,
    height: 10,
    depth: 30
  },
  racks: [
    {
      id: 'rack-001',
      position: { x: 25, y: 0, z: 15 },
      dimensions: { width: 30, height: 10, depth: 3 },
      items: (() => {
        // Generate about 100 items scattered around the rack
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
        let seed = 12345;
        const random = () => {
          seed = (seed * 9301 + 49297) % 233280;
          return seed / 233280;
        };

        // Generate 100 items with random grid positions
        // Position format: "layer.position.depth" (e.g., "3.5.2")
        const usedPositions = new Set<string>();

        for (let i = 1; i <= 100; i++) {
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
            id: `item-${String(i).padStart(3, '0')}`,
            name: productNames[(i - 1) % productNames.length],
            quantity: Math.floor(random() * 100) + 10,
            position: positionKey
          });
        }

        return items;
      })()
    }
  ],
  aisles: [
    { id: 'aisle-001', start: { x: 0, y: 0, z: 0 }, end: { x: 0, y: 0, z: 30 }, width: 3 },
    { id: 'aisle-002', start: { x: 20, y: 0, z: 0 }, end: { x: 20, y: 0, z: 30 }, width: 3 },
    { id: 'aisle-003', start: { x: 40, y: 0, z: 0 }, end: { x: 40, y: 0, z: 30 }, width: 3 }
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

app.listen(PORT, () => {
  console.log(`🚀 Backend server running on http://localhost:${PORT}`);
  console.log(`📦 Available endpoints:`);
  console.log(`   GET /api/warehouse`);
  console.log(`   GET /api/warehouse/racks`);
  console.log(`   GET /api/warehouse/racks/:id`);
  console.log(`   GET /api/warehouse/items`);
  console.log(`   GET /api/warehouse/items/:id`);
});

