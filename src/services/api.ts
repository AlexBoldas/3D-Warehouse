// Re-export repository as API for backward compatibility
import { warehouseRepository } from '../repositories/warehouseRepository';

// Re-export types for convenience
export type { Warehouse, Rack, Item, Position, WarehouseDimensions, Aisle, PalletMovement } from '../types/warehouse';

// Use repository instead of HTTP calls
export const warehouseApi = {
  getWarehouse: () => warehouseRepository.getWarehouse(),
  getRacks: () => warehouseRepository.getRacks(),
  getRack: (id: string) => warehouseRepository.getRack(id),
  getItems: () => warehouseRepository.getItems(),
  getMovements: () => warehouseRepository.getMovements(),
};

