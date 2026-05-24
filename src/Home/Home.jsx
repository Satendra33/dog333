import React from 'react'

function App() {
  return (
    <div>

      
                
                <button className='mt-2.5 bg-black size-15 '> <p className='text-amber-50 text-2xl'>&#9776;</p> </button>
                  <br/>
                <button className='border-2  border-emerald-500 w-50 h-10 ml-200 rounded-3xl  text-emerald-400'>
                  Existing Members</button>
                  <br/><br/> 

                  
                  <button className='bg-emerald-400 ml-150 h-15 w-80 text-blue-200 rounded-xl text-xl'  style={{fontWeight: 'bold'}}> 
                    Login</button>
                    <br/><br/>
                  <button className='bg-rose-600 ml-150 h-15 w-80  rounded-xl text-xl text-amber-50'  style={{fontWeight: 'bold'}}> 
                    Join Now </button> 
                    <br/><br/>
                  <button className='ml-150 border-2 h-10 w-48 text-blue-400  rounded-3xl  'style={{fontWeight: '10'}}  > 
                    New to <span className='text-red-700'>Shadi.com?</span> </button>  <br/><br/>
                 
                  <button className=' ml-150 h-12 w-80 text-green-400 border-2 rounded-3xl text-xl'   > 
                    Install App</button>
                    <br/>  <br/> 
                    
                     <button className=' ml-150 h-12 w-80 text-blue-400 border-2 rounded-3xl text-xl'   > 
                    About Shadi.com </button>
                    <br/>   <br/>
                     <button className=' ml-150 h-12 w-80 text-blue-400 border-2 rounded-3xl text-xl'   > 
                    Contact us </button>
                    <br/>  
                    <div className='h-10 bg-emerald-400 mt-5'></div> 
    </div>
  )
}

export default App