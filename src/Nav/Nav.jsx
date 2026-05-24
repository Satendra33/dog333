import React from 'react'
import { createBrowserRouter,RouterProvider,Link } from 'react-router-dom'
import Home from '../Home/Home.jsx'
import About from '../About/About.jsx'


function Nav() {
  return (
    <div>

         
<div className='  h-28 text-center p-0.5  bg-emerald-400'>
                  <div className='italic text-7xl text-amber-50 ' style={{fontWeight: 'bold'}}>Shadi.com</div>
                    <div className='text-amber-50  text-3xl fancy-text ' style={{fontWeight: 'bold'}}>dream into reality</div>
                  
</div>
            

        <ul className='grid grid-cols-2  '>


            <li><Link to='/' className='absolute border-2 border-black-50 rounded-xl ml-300 mt-1.5 text-black '>Home</Link></li>
            
            <li><Link to='/about' className='absolute ml-130  rounded-xl mt-1.5 text-black border-2 border-black'>About</Link></li>
           
            
        
        
        </ul>

             


    </div>
  )
}

export default Nav