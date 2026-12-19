import React from 'react'
import ReactDOM from 'react-dom/client'
import { HelmetProvider } from 'react-helmet-async';
import App from './App'
import { loaderFor } from './routeChunks'
import './index.css'

const root = ReactDOM.createRoot(document.getElementById('root')!)

let mounted = false
const mount = () => {
  if (mounted) return
  mounted = true
  root.render(
    <React.StrictMode>
      <HelmetProvider>
        <App />
      </HelmetProvider>
    </React.StrictMode>,
  )
  // Hover polish is not needed for first paint: load it when the browser is idle.
  const idle = (window as Window & { requestIdleCallback?: (cb: () => void, o?: { timeout: number }) => number }).requestIdleCallback
  const later = () => import('./lib/cardSpotlight').then((m) => m.startCardSpotlight()).catch(() => {})
  if (idle) idle(later, { timeout: 4000 })
  else window.setTimeout(later, 2500)
}

// A page that opens directly on an inner route keeps its prerendered HTML on screen until that route's code
// has arrived, then draws the real page in one step. Without this the app mounted first and showed a blank
// screen while the page code was still on its way. Never waits more than 3 seconds, and a failed download
// falls through to the normal mount, where the route error boundary handles it.
const pageCode = loaderFor(window.location.pathname)
if (pageCode) {
  pageCode().then(mount, mount)
  window.setTimeout(mount, 3000)
} else {
  mount()
}
