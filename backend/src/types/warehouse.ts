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

export interface Warehouse {
  id: string;
  name: string;
  dimensions: WarehouseDimensions;
  racks: Rack[];
  aisles: Aisle[];
}

