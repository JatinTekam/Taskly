



function HeroSectionLeft({handleShowLogin,handleShowSignup}){

  
    return (
    <>
    <h1 className='text-6xl tracking-[5px]'>Taskly</h1>
      <p className=' sm:text-sm xl:text-2xl 2xl:text-3xl'>Where Tasks Turn Into <span className='bg-green-500 rounded-sm text-white'>Achievements.</span></p>
      <div className='flex gap-3'>
        <p className='text-red-500'>Organize </p>{'->'}
        <p className='text-red-800'>Prioritize </p>{'->'}
        <p  className='text-green-500'>Succeed</p>
      </div>
     <div className='mt-5 flex flex-col gap-3'>
       <p className='text-md xl:text-xl 2xl:text-2xl'>
        ✅Because Every Task Deserves To Be Done.
      </p>
      <p className='text-md xl:text-xl 2xl:text-2xl'>
        ✅Your Day, Perfectly Planned.
      </p>
      <p className='text-md xl:text-xl 2xl:text-2xl'>
        ✅Your Day, Perfectly Planned.
      </p>
     </div>
     <div className='flex gap-5 mt-5'>
       <button className='w-30 bg-[#645bff] shadow-lg text-white px-2 py-2 rounded-lg hover:scale-105 hover:cursor-pointer transition-all' onClick={()=>handleShowLogin()}>Log in {">"}</button>
       <button className='w-30 text-black shadow-lg px-2 py-2 border rounded-lg hover:scale-105 hover:cursor-pointer transition-all' onClick={()=>handleShowSignup()}>Sign up {">"}</button>
      </div>
    </>
    )
}

export default HeroSectionLeft;