import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import LoginView from './components/authentication/login.view'
import './index.css'
import { RouterProvider } from 'react-router-dom'
import {router} from './route'
function App() {
  const [count, setCount] = useState(0)

  return (
    <>
     <RouterProvider router={router}/>
    </>
  )
}

export default App
