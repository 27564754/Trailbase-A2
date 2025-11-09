import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'

import App from '/workspaces/Trailbase-A2/my-admin/src/admin/index.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
