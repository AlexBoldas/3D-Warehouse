import type { Warehouse, Rack, Item, Position, PalletMovement } from '../types/warehouse';

// Helper function to generate items for a rack (same as backend)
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

// Mock warehouse data (same as backend)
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
      position: { x: 70, y: 0, z: 55 },
      length: 80,
      width: 1.5,
      height: 0.3
    },
    // Smaller perpendicular conveyors between racks connecting to main conveyor
    {
      id: 'conveyor-001',
      position: { x: 50, y: 0, z: 25 },
      length: 38,
      width: 1.5,
      height: 0.3,
      rotation: 0
    },
    {
      id: 'conveyor-002',
      position: { x: 50, y: 0, z: 35 },
      length: 38,
      width: 1.5,
      height: 0.3,
      rotation: 0
    },
    {
      id: 'conveyor-003',
      position: { x: 50, y: 0, z: 45 },
      length: 38,
      width: 1.5,
      height: 0.3,
      rotation: 0
    },
    {
      id: 'conveyor-004',
      position: { x: 50, y: 0, z: 55 },
      length: 38,
      width: 1.5,
      height: 0.3,
      rotation: 0
    },
    {
      id: 'conveyor-005',
      position: { x: 50, y: 0, z: 65 },
      length: 38,
      width: 1.5,
      height: 0.3,
      rotation: 0
    },
    {
      id: 'conveyor-006',
      position: { x: 50, y: 0, z: 75 },
      length: 38,
      width: 1.5,
      height: 0.3,
      rotation: 0
    },
    {
      id: 'conveyor-007',
      position: { x: 50, y: 0, z: 85 },
      length: 38,
      width: 1.5,
      height: 0.3,
      rotation: 0
    }
  ]
};

// Repository class to manage warehouse data and movements
class WarehouseRepository {
  private warehouse: Warehouse;
  private activeMovements: PalletMovement[] = [];
  private movementCounter = 0;
  private movementInterval: NodeJS.Timeout | null = null;

  constructor() {
    // Deep clone the warehouse to avoid mutations
    this.warehouse = JSON.parse(JSON.stringify(mockWarehouse));
    this.startMovementGeneration();
  }

  // Generate mock movements from rack to nearest conveyor (same logic as backend)
  private generateMockMovement(): PalletMovement | null {
    const racks = this.warehouse.racks;
    const conveyorBelts = this.warehouse.conveyorBelts || [];
    const smallConveyors = conveyorBelts.filter(cb => cb.id.startsWith('conveyor-') && cb.id !== 'conveyor-main');

    if (smallConveyors.length === 0) {
      return null;
    }

    // Pick a random rack
    const fromRack = racks[Math.floor(Math.random() * racks.length)];

    if (!fromRack.items.length) {
      return null;
    }

    // Pick a random pallet from the rack
    const pallet = fromRack.items[Math.floor(Math.random() * fromRack.items.length)];
    const fromPosition = pallet.position || '0.0.0';

    // Find the nearest small conveyor to this rack
    const nearestConveyor = smallConveyors.reduce((nearest, conv) => {
      if (!nearest) return conv;
      const distNearest = Math.abs(nearest.position.z - fromRack.position.z);
      const distConv = Math.abs(conv.position.z - fromRack.position.z);
      return distConv < distNearest ? conv : nearest;
    }, smallConveyors[0]);

    if (!nearestConveyor) {
      return null;
    }

    this.movementCounter++;
    return {
      id: `movement-${String(this.movementCounter).padStart(3, '0')}`,
      palletId: pallet.id,
      fromRackId: fromRack.id,
      fromPosition,
      toConveyorId: nearestConveyor.id,
      status: 'pending',
      estimatedDuration: 5000 + Math.random() * 5000
    };
  }

  // Start generating mock movements continuously
  private startMovementGeneration(): void {
    this.movementInterval = setInterval(() => {
      if (this.activeMovements.length < 20) {
        const newMovement = this.generateMockMovement();
        if (newMovement) {
          newMovement.status = 'moving';
          newMovement.startTime = Date.now();
          this.activeMovements.push(newMovement);

          // Mark as completed after estimated duration
          setTimeout(() => {
            const movement = this.activeMovements.find(m => m.id === newMovement.id);
            if (movement) {
              movement.status = 'completed';
              // Remove after 1 second
              setTimeout(() => {
                this.activeMovements = this.activeMovements.filter(m => m.id !== movement.id);
              }, 1000);
            }
          }, newMovement.estimatedDuration);
        }
      }
    }, 1000);
  }

  // Stop movement generation (cleanup)
  public stopMovementGeneration(): void {
    if (this.movementInterval) {
      clearInterval(this.movementInterval);
      this.movementInterval = null;
    }
  }

  // Get warehouse data
  public getWarehouse(): Promise<Warehouse> {
    return Promise.resolve(JSON.parse(JSON.stringify(this.warehouse)));
  }

  // Get all racks
  public getRacks(): Promise<Rack[]> {
    return Promise.resolve(JSON.parse(JSON.stringify(this.warehouse.racks)));
  }

  // Get rack by ID
  public getRack(id: string): Promise<Rack> {
    const rack = this.warehouse.racks.find(r => r.id === id);
    if (!rack) {
      return Promise.reject(new Error('Rack not found'));
    }
    return Promise.resolve(JSON.parse(JSON.stringify(rack)));
  }

  // Get all items across all racks
  public getItems(): Promise<(Item & { rackId: string; rackPosition: Position })[]> {
    const allItems = this.warehouse.racks.flatMap(rack =>
      rack.items.map(item => ({
        ...item,
        rackId: rack.id,
        rackPosition: rack.position
      }))
    );
    return Promise.resolve(JSON.parse(JSON.stringify(allItems)));
  }

  // Get item by ID
  public getItem(id: string): Promise<Item & { rackId: string; rackPosition: Position }> {
    for (const rack of this.warehouse.racks) {
      const item = rack.items.find(i => i.id === id);
      if (item) {
        return Promise.resolve({
          ...item,
          rackId: rack.id,
          rackPosition: rack.position
        });
      }
    }
    return Promise.reject(new Error('Item not found'));
  }

  // Get all active movements
  public getMovements(): Promise<PalletMovement[]> {
    return Promise.resolve(JSON.parse(JSON.stringify(this.activeMovements)));
  }

  // Get movement by ID
  public getMovement(id: string): Promise<PalletMovement> {
    const movement = this.activeMovements.find(m => m.id === id);
    if (!movement) {
      return Promise.reject(new Error('Movement not found'));
    }
    return Promise.resolve(JSON.parse(JSON.stringify(movement)));
  }

  // Create a new movement manually
  public createMovement(data: {
    palletId: string;
    fromRackId: string;
    fromPosition: string;
    toConveyorId?: string;
    toRackId?: string;
    toPosition?: string;
  }): Promise<PalletMovement> {
    const { palletId, fromRackId, fromPosition, toConveyorId, toRackId, toPosition } = data;

    if (!palletId || !fromRackId || !fromPosition || (!toConveyorId && !toRackId)) {
      return Promise.reject(new Error('Missing required fields: palletId, fromRackId, fromPosition, and either toConveyorId or toRackId'));
    }

    this.movementCounter++;
    const movement: PalletMovement = {
      id: `movement-${String(this.movementCounter).padStart(3, '0')}`,
      palletId,
      fromRackId,
      fromPosition,
      toConveyorId,
      toRackId,
      toPosition,
      status: 'pending',
      estimatedDuration: 5000 + Math.random() * 5000
    };

    this.activeMovements.push(movement);
    return Promise.resolve(JSON.parse(JSON.stringify(movement)));
  }
}

// Export singleton instance
export const warehouseRepository = new WarehouseRepository();

// Re-export types for convenience
export type { Warehouse, Rack, Item, Position, WarehouseDimensions, Aisle, PalletMovement } from '../types/warehouse';

