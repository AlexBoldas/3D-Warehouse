import { useEffect } from 'react'
import Warehouse3D from './components/Warehouse3D'
import { useAppDispatch, useAppSelector } from './store/hooks'
import { fetchWarehouse } from './store/warehouseSlice'
import './App.css'

console.log('App.tsx file loaded')

function App() {
  console.log('App component rendering...')
  
  const dispatch = useAppDispatch()
  const { data: warehouse, loading, error } = useAppSelector((state) => state.warehouse)

  console.log('App render - loading:', loading, 'error:', error, 'warehouse:', warehouse ? 'exists' : 'null')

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
      </div>
      <Warehouse3D warehouse={warehouse} />
    </div>
  )
}

export default App
