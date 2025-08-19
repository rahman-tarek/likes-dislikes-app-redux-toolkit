import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import Mycontext from './context/MyContext.js'
import { Provider } from 'react-redux'
import reducer from './reducer/reducer.js'
import store from './redux/store.js'

createRoot(document.getElementById('root')).render(

  <Provider store={store}>
    <App />
  </Provider>
)
