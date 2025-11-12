import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { warehouseApi } from '../services/api';
import type { Warehouse } from '../types/warehouse';

console.log('📦 Warehouse slice loading...');

// Async thunk for fetching warehouse data
export const fetchWarehouse = createAsyncThunk(
  'warehouse/fetchWarehouse',
  async (_, { rejectWithValue }) => {
    console.log('🚀 fetchWarehouse thunk called');
    try {
      console.log('📡 About to call warehouseApi.getWarehouse()...');
      const data = await warehouseApi.getWarehouse();
      console.log('✅ Warehouse data received in thunk:', data);
      return data;
    } catch (error) {
      console.error('❌ Error in fetchWarehouse thunk:', error);
      const errorMessage = error instanceof Error ? error.message : 'Failed to fetch warehouse';
      return rejectWithValue(errorMessage);
    }
  }
);

interface WarehouseState {
  data: Warehouse | null;
  loading: boolean;
  error: string | null;
}

const initialState: WarehouseState = {
  data: null,
  loading: true, // Start with loading true so we show loading screen on mount
  error: null,
};

const warehouseSlice = createSlice({
  name: 'warehouse',
  initialState,
  reducers: {
    clearError: (state) => {
      state.error = null;
    },
    resetWarehouse: (state) => {
      state.data = null;
      state.error = null;
      state.loading = false;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchWarehouse.pending, (state) => {
        console.log('⏳ fetchWarehouse.pending - setting loading to true');
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchWarehouse.fulfilled, (state, action) => {
        console.log('✅ fetchWarehouse.fulfilled - setting data:', action.payload);
        state.loading = false;
        state.data = action.payload;
        state.error = null;
      })
      .addCase(fetchWarehouse.rejected, (state, action) => {
        console.log('❌ fetchWarehouse.rejected - setting error:', action.payload);
        state.loading = false;
        state.error = action.payload as string || 'Failed to fetch warehouse';
        state.data = null;
      });
  },
});

export const { clearError, resetWarehouse } = warehouseSlice.actions;
export default warehouseSlice.reducer;

