
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

import {store} from './store.js'
import { Provider } from 'react-redux'
import { ApiProvider } from '@reduxjs/toolkit/query/react'
import { jsonPlaceholderApi } from './services/jsonPlaceholderApi.js'

createRoot(document.getElementById('root')).render(
  
 <Provider store={store}>
   <App />
 </Provider>
   
)
