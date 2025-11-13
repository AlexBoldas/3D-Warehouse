import type { Warehouse, Rack, Item, Position, PalletMovement } from '../types/warehouse';

const API_BASE_URL = 'http://localhost:3001/api';

console.log('api.ts loaded, API_BASE_URL:', API_BASE_URL);

// Re-export types for convenience
export type { Warehouse, Rack, Item, Position, WarehouseDimensions, Aisle, PalletMovement } from '../types/warehouse';

export const warehouseApi = {
  getWarehouse: async (): Promise<Warehouse> => {
    const url = `${API_BASE_URL}/warehouse`;
    console.log('Making request to:', url);
    try {
      const response = await fetch(url, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
        },
      });
      console.log('Response status:', response.status, response.statusText);
      if (!response.ok) {
        const errorText = await response.text();
        console.error('Response error:', errorText);
        throw new Error(`Failed to fetch warehouse: ${response.status} ${response.statusText}`);
      }
      const data = await response.json();
      console.log('Response data received:', data);
      return data;
    } catch (error) {
      console.error('Fetch error:', error);
      if (error instanceof TypeError && error.message.includes('fetch')) {
        throw new Error('Network error: Could not connect to backend. Is the server running on http://localhost:3001?');
      }
      throw error;
    }
  },
  
  getRacks: async (): Promise<Rack[]> => {
    const response = await fetch(`${API_BASE_URL}/warehouse/racks`);
    if (!response.ok) throw new Error('Failed to fetch racks');
    return response.json();
  },
  
  getRack: async (id: string): Promise<Rack> => {
    const response = await fetch(`${API_BASE_URL}/warehouse/racks/${id}`);
    if (!response.ok) throw new Error('Failed to fetch rack');
    return response.json();
  },
  
  getItems: async (): Promise<(Item & { rackId: string; rackPosition: Position })[]> => {
    const response = await fetch(`${API_BASE_URL}/warehouse/items`);
    if (!response.ok) throw new Error('Failed to fetch items');
    return response.json();
  },
  
  getMovements: async (): Promise<PalletMovement[]> => {
    const response = await fetch(`${API_BASE_URL}/movements`);
    if (!response.ok) throw new Error('Failed to fetch movements');
    return response.json();
  },
};

