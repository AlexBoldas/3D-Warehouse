# Warehouse Backend API

Mock backend server for the 3D Warehouse application, built with TypeScript and Express.

## Setup

1. Install dependencies:
```bash
npm install
```

2. Start the development server (with hot reload):
```bash
npm run dev
```

3. Or start the production server:
```bash
npm start
```

4. Build TypeScript to JavaScript:
```bash
npm run build
```

5. Type check without building:
```bash
npm run type-check
```

The server will run on `http://localhost:3001`

## API Endpoints

### GET `/api/warehouse`
Returns the complete warehouse data including dimensions, racks, and aisles.

**Response:**
```json
{
  "id": "warehouse-001",
  "name": "Main Distribution Center",
  "dimensions": { "width": 50, "height": 10, "depth": 30 },
  "racks": [...],
  "aisles": [...]
}
```

### GET `/api/warehouse/racks`
Returns all racks in the warehouse.

### GET `/api/warehouse/racks/:id`
Returns a specific rack by ID.

### GET `/api/warehouse/items`
Returns all items across all racks.

### GET `/api/warehouse/items/:id`
Returns a specific item by ID.

## Mock Data

The server includes mock data for:
- 5 racks with various items (each rack supports 3 pallets)
- Warehouse dimensions: 50m × 10m × 30m
- Multiple product items distributed across racks
- Custom rack dimensions (width, height, depth) per rack

