import { Component, StrictMode } from 'react'
import { MotionConfig } from 'framer-motion'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { AppSettingsProvider } from './context/AppSettings.jsx'

class GlobalErrorBoundary extends Component {
  constructor(props) {
    super(props)
    this.state = { hasError: false, error: null, info: null }
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error }
  }

  componentDidCatch(error, info) {
    console.error('SYNX LAB uncaught error:', error, info)
    this.setState({ info })
  }

  render() {
    if (this.state.hasError) {
      return (
        <div style={{
          padding: '40px',
          color: '#ff6b6b',
          backgroundColor: '#07060e',
          minHeight: '100vh',
          fontFamily: 'monospace',
          zIndex: 999999,
          position: 'relative',
        }}>
          <h1 style={{ color: '#e6d5b8' }}>Error de renderizado en SYNX LAB</h1>
          <p style={{ color: '#ffffff' }}>{this.state.error?.toString()}</p>
          <pre style={{
            background: 'rgba(255,255,255,0.05)',
            padding: '20px',
            borderRadius: '8px',
            overflowX: 'auto',
            color: '#a855f7'
          }}>
            {this.state.error?.stack}
            {'\n\nComponent Stack:\n'}
            {this.state.info?.componentStack}
          </pre>
        </div>
      )
    }
    return this.props.children
  }
}

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <GlobalErrorBoundary>
      <AppSettingsProvider>
        <MotionConfig reducedMotion="user">
          <App />
        </MotionConfig>
      </AppSettingsProvider>
    </GlobalErrorBoundary>
  </StrictMode>,
)
