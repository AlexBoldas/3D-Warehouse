# 3D Warehouse Visualization

A React + TypeScript application that renders a 3D warehouse visualization using React Three Fiber and Three.js, with a mock backend API server.

## Features

- 🏭 Interactive 3D warehouse visualization
- 📦 Multiple shelves with items
- 🎨 Color-coded items for easy identification
- 🖱️ Interactive controls (zoom, rotate, pan)
- 🔌 RESTful API backend with mock data
- ⚡ Built with React, TypeScript, and Vite

## Getting Started

### Prerequisites

- Node.js (v18 or higher)
- npm

### Installation

1. Install frontend dependencies:
```bash
npm install
```

2. Install backend dependencies:
```bash
cd backend
npm install
cd ..
```

### Running the Application

You need to run both the frontend and backend servers:

1. **Start the backend server** (in one terminal):
```bash
cd backend
npm run dev
```

The backend will run on `http://localhost:3001`

2. **Start the frontend development server** (in another terminal):
```bash
npm run dev
```

The frontend will run on `http://localhost:5173` (or another port if 5173 is taken)

3. Open your browser and navigate to the frontend URL (usually `http://localhost:5173`)

## Project Structure

```
my-app/
├── src/
│   ├── components/
│   │   └── Warehouse3D.tsx    # 3D warehouse visualization component
│   ├── services/
│   │   └── api.ts             # API service for backend communication
│   ├── App.tsx                 # Main application component
│   └── main.tsx               # Application entry point
├── backend/
│   ├── server.js              # Express server with mock APIs
│   ├── package.json
│   └── README.md
└── package.json
```

## Backend API

The backend provides mock data for the warehouse. See [backend/README.md](./backend/README.md) for API documentation.

### Available Endpoints

- `GET /api/warehouse` - Get complete warehouse data
- `GET /api/warehouse/shelves` - Get all shelves
- `GET /api/warehouse/shelves/:id` - Get specific shelf
- `GET /api/warehouse/items` - Get all items
- `GET /api/warehouse/items/:id` - Get specific item

## Technologies Used

- **Frontend:**
  - React 19
  - TypeScript
  - Vite
  - React Three Fiber
  - Three.js
  - @react-three/drei

- **Backend:**
  - Express.js
  - CORS

## Controls

- **Mouse Drag**: Rotate the camera around the warehouse
- **Scroll Wheel**: Zoom in/out
- **Right Click + Drag**: Pan the view
- **Hover over shelves**: See item count information
