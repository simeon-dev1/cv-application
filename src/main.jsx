import React from 'react'
import ReactDOM from 'react-dom/client'
import "./styles/styles.css"

import App from './App'
import Clock from './Clock'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
  	<Clock />
    <App />
  </React.StrictMode>
)
