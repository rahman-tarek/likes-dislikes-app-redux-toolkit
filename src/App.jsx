import './index.css'
import LikesDislikes from './components/LikesDislikes'
import Mycontext from './context/MyContext'
import { useReducer } from 'react'
import reducer from './reducer/reducer'

const mystate = {
  likes: 1,
  dislikes: 0
}

function App() {
  const [state, dispatch] = useReducer(reducer, mystate)
  return (
    <Mycontext.Provider value={{ state, dispatch }}>
      <LikesDislikes />
    </Mycontext.Provider>
  )
}

export default App
