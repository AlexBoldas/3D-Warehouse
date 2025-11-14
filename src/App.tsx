import { useEffect, useState, useRef } from 'react'
import Warehouse3D from './components/Warehouse3D'
import { useAppDispatch, useAppSelector } from './store/hooks'
import { fetchWarehouse } from './store/warehouseSlice'
import { warehouseApi } from './services/api'
import type { PalletMovement } from './types/warehouse'
import './App.css'

console.log('App.tsx file loaded')

function App() {
  console.log('App component rendering...')
  
  const dispatch = useAppDispatch()
  const { data: warehouse, loading, error } = useAppSelector((state) => state.warehouse)

  console.log('App render - loading:', loading, 'error:', error, 'warehouse:', warehouse ? 'exists' : 'null')

  const [movements, setMovements] = useState<PalletMovement[]>([]);
  const movementsIntervalRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    console.log('✅ useEffect hook executed!')
    console.log('App component mounted, useEffect running...')
    console.log('🚀 Dispatching fetchWarehouse thunk...')
    
    // Fetch on mount if we don't have data
    if (!warehouse) {
      console.log('📡 Dispatching fetchWarehouse action...')
      dispatch(fetchWarehouse())
      console.log('📡 fetchWarehouse action dispatched')
    } else {
      console.log('⏭️ Skipping fetch - warehouse already exists')
    }
  }, [dispatch, warehouse])

  // Poll for movements every second
  useEffect(() => {
    const pollMovements = async () => {
      try {
        const movementsData = await warehouseApi.getMovements();
        setMovements(movementsData);
      } catch (error) {
        console.error('Failed to fetch movements:', error);
      }
    };
    
    // Poll immediately, then every second
    pollMovements();
    movementsIntervalRef.current = setInterval(pollMovements, 1000);
    
    // Cleanup on unmount
    return () => {
      if (movementsIntervalRef.current) {
        clearInterval(movementsIntervalRef.current);
      }
    };
  }, [])

  const handleRetry = () => {
    console.log('🔄 Retry button clicked - dispatching fetchWarehouse')
    dispatch(fetchWarehouse())
  }

  if (loading) {
    return (
      <div style={{ 
        display: 'flex', 
        justifyContent: 'center', 
        alignItems: 'center', 
        height: '100vh',
        background: '#1a1a1a',
        color: 'white',
        fontSize: '1.5rem'
      }}>
        Loading warehouse...
      </div>
    )
  }

  if (error) {
    return (
      <div style={{ 
        display: 'flex', 
        flexDirection: 'column',
        justifyContent: 'center', 
        alignItems: 'center', 
        height: '100vh',
        background: '#1a1a1a',
        color: 'white',
        gap: '1rem'
      }}>
        <h2>Error loading warehouse</h2>
        <p>{error}</p>
        <p style={{ fontSize: '0.9rem', color: '#888' }}>
          Make sure the backend server is running on http://localhost:3001
        </p>
        <button 
          onClick={handleRetry}
          style={{
            padding: '10px 20px',
            background: '#4a9eff',
            color: 'white',
            border: 'none',
            borderRadius: '4px',
            cursor: 'pointer',
            fontSize: '1rem'
          }}
        >
          Retry
        </button>
        <p style={{ fontSize: '0.8rem', color: '#666', marginTop: '20px' }}>
          Check the browser console (F12) for detailed error messages
        </p>
      </div>
    )
  }

  if (!warehouse) {
    return null
  }

  const activeMovementsCount = movements.filter(m => m.status === 'moving' || m.status === 'pending').length;

  return (
    <div style={{ width: '100%', height: '100vh', position: 'relative' }}>
      <div style={{
        position: 'absolute',
        top: '20px',
        left: '20px',
        zIndex: 10,
        background: 'rgba(0, 0, 0, 0.7)',
        color: 'white',
        padding: '15px 20px',
        borderRadius: '8px',
        fontFamily: 'Arial, sans-serif'
      }}>
        <h2 style={{ margin: '0 0 10px 0' }}>{warehouse.name}</h2>
        <p style={{ margin: '5px 0', fontSize: '0.9rem' }}>
          Dimensions: {warehouse.dimensions.width}m × {warehouse.dimensions.height}m × {warehouse.dimensions.depth}m
        </p>
        <p style={{ margin: '5px 0', fontSize: '0.9rem' }}>
          Racks: {warehouse.racks.length} | Total Items: {warehouse.racks.reduce((sum, rack) => sum + rack.items.length, 0)}
        </p>
        <p style={{ margin: '5px 0', fontSize: '0.9rem', color: activeMovementsCount > 0 ? '#4a9eff' : '#888' }}>
          Active Movements: {activeMovementsCount}
        </p>
      </div>
      <Warehouse3D warehouse={warehouse} movements={movements} />
    </div>
  )
}

export default App
