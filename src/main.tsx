import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { Provider } from 'react-redux'
import './index.css'
import App from './App.tsx'
import { store } from './store/store'

console.log('main.tsx loaded')
console.log('Root element:', document.getElementById('root'))
console.log('Redux store:', store)

const rootElement = document.getElementById('root')
if (!rootElement) {
  console.error('❌ Root element not found!')
} else {
  console.log('✅ Root element found, creating root...')
  const root = createRoot(rootElement)
  console.log('✅ Root created, rendering App with Redux Provider...')
  root.render(
    <StrictMode>
      <Provider store={store}>
        <App />
      </Provider>
    </StrictMode>,
  )
  console.log('✅ App rendered with Redux Provider')
}
