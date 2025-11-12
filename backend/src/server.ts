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
      position: { x: 5, y: 0, z: 15 },
      dimensions: { width: 3, height: 4, depth: 1.2 },
      items: [
        { id: 'item-001', name: 'Product A', quantity: 50 },
        { id: 'item-002', name: 'Product B', quantity: 30 },
        { id: 'item-003', name: 'Product C', quantity: 75 }
      ]
    },
    {
      id: 'rack-002',
      position: { x: 9.5, y: 0, z: 15 },
      dimensions: { width: 3, height: 5, depth: 1.2 },
      items: [
        { id: 'item-004', name: 'Product D', quantity: 25 },
        { id: 'item-005', name: 'Product E', quantity: 100 },
        { id: 'item-006', name: 'Product F', quantity: 40 }
      ]
    },
    {
      id: 'rack-003',
      position: { x: 14, y: 0, z: 15 },
      dimensions: { width: 3, height: 3.5, depth: 1.2 },
      items: [
        { id: 'item-007', name: 'Product G', quantity: 60 },
        { id: 'item-008', name: 'Product H', quantity: 80 },
        { id: 'item-009', name: 'Product I', quantity: 35 }
      ]
    },
    {
      id: 'rack-004',
      position: { x: 18.5, y: 0, z: 15 },
      dimensions: { width: 3, height: 4.5, depth: 1.2 },
      items: [
        { id: 'item-010', name: 'Product J', quantity: 45 },
        { id: 'item-011', name: 'Product K', quantity: 90 },
        { id: 'item-012', name: 'Product L', quantity: 55 }
      ]
    },
    {
      id: 'rack-005',
      position: { x: 23, y: 0, z: 15 },
      dimensions: { width: 3, height: 4, depth: 1.2 },
      items: [
        { id: 'item-013', name: 'Product M', quantity: 65 },
        { id: 'item-014', name: 'Product N', quantity: 55 },
        { id: 'item-015', name: 'Product O', quantity: 70 }
      ]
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

