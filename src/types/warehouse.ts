export interface WarehouseDimensions {
  width: number;
  height: number;
  depth: number;
}

export interface Position {
  x: number;
  y: number;
  z: number;
}

export interface Item {
  id: string;
  name: string;
  quantity: number;
  position?: string; // Position in format "layer.position.depth" (e.g., "3.5.2" = layer 3, position 5, depth 2)
}

export interface Rack {
  id: string;
  position: Position;
  dimensions: { width: number; height: number; depth: number };
  items: Item[];
}

export interface Aisle {
  id: string;
  start: Position;
  end: Position;
  width: number;
}

export interface ConveyorBelt {
  id: string;
  position: Position;
  length: number;
  width?: number;
  height?: number;
  rotation?: number; // Rotation in radians (0 = no rotation, Math.PI/2 = 90 degrees)
}

export interface Warehouse {
  id: string;
  name: string;
  dimensions: WarehouseDimensions;
  racks: Rack[];
  aisles: Aisle[];
  conveyorBelts?: ConveyorBelt[];
}

export interface PalletMovement {
  id: string;
  palletId: string;
  fromRackId: string;
  fromPosition: string;
  toConveyorId?: string;
  toRackId?: string;
  toPosition?: string;
  status: 'pending' | 'moving' | 'completed' | 'failed';
  estimatedDuration: number;
  startTime?: number;
}

