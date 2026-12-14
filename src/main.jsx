import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { configureStore} from "@reduxjs/toolkit"
import {Provider} from "react-redux"
import useReducer  from './Features/User.jsx'
import themeReducer from './Features/Theme.jsx'
const store = configureStore({
  reducer:{
    user: useReducer,
    theme: themeReducer
  },
});

createRoot(document.getElementById('root')).render(
  <StrictMode>

    <Provider store={store}>
      <App />
    </Provider>
    
  </StrictMode>,
)
