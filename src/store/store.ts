import { configureStore } from '@reduxjs/toolkit';
import warehouseReducer from './warehouseSlice';

console.log('🔧 Redux store configuration loading...');

export const store = configureStore({
  reducer: {
    warehouse: warehouseReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: ['warehouse/fetchWarehouse/pending', 'warehouse/fetchWarehouse/fulfilled', 'warehouse/fetchWarehouse/rejected'],
      },
    }),
});

console.log('✅ Redux store created');

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;

