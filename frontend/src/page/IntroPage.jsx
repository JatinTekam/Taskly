import Signup from '../components/Signup'
import Login from '../components/Login'
import HeroSectionLeft from '../components/HeroSectionLeft'
import HeroSectionRigth from '../components/HeroSewctionRight'



import { useState } from 'react'

function IntroPage(){

const[login,setLogin]=useState(false);
const[signup,setSignup]=useState(false);



function handleShowLogin(){
  setLogin(!login);
}
function handleShowSignup(){
  setSignup(!signup);
}


return( 
<div className='w-screen h-screen  flex  bg-gradient-to-b from-[#F6EBD8] from-10%'>
   <div className='w-screen h-screen flex flex-wrap bg-gradient-to-b from-[#F6EBD8] from-10%'>
  <div className='w-full  md:w-1/2 h-1/2 md:h-screen flex flex-col gap-3 mb-10 justify-center items-center'>
    <HeroSectionLeft handleShowLogin={handleShowLogin} handleShowSignup={handleShowSignup}/>
  </div>
  <div className=' w-full md:w-1/2 h-1/2 md:h-screen flex flex-col gap-3 pr-5 pl-5 justify-center items-center'>
    <HeroSectionRigth/>
  </div>
</div>
     {login && <Login handleShowLogin={handleShowLogin}/>}
     {signup && <Signup handleShowSignup={handleShowSignup}/>}
     <div>
     </div>
    </div> 
    )
}

export default IntroPage;