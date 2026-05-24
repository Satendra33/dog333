import React from 'react'
import { createBrowserRouter,RouterProvider ,Link} from 'react-router-dom'
import Nav from './Nav/Nav'
import About from './About/About'
import Home from './Home/Home.jsx'
const m=createBrowserRouter([{
    path:'/',
    element:<div><Nav/><Home/></div>
},

{
    path:'/about',
    element:<div><Nav/><About/></div>,
},])







function App() {
  return (
    <div>
        <RouterProvider router={m} />
    </div>
  )
}

export default App