import {useState} from 'react';

export default function App(){

  return(
    <>
      <Content />
    </>
  )
}

function Content(){
  return(
    <div className="flex h-screen">

      <SideBar/>
      <MainContent/>

    </div>
  )
}

function SideBar(){
  return(<>
      <div className="bg-white flex flex-col items-center gap-[10px] py-[10px] sm:w-[250px] w-[0px] transition-all duration-300 sm:px-[10px] px-[0px]" > 
        <div className="border-1 rounded-[10px] bg-gray-300 w-[220px] flex justify-between px-[7px] py-[2px] items-center cursor-pointer hover:px-[10px] hover:border-2 transition-hover duration-150 ">
          <div className='font-medium'>Home</div>
          <div><img src="https://cdn-icons-png.flaticon.com/512/25/25694.png" alt="Home" className=' w-[20px]'/></div>
        </div>
        <div className="border-1 rounded-[10px] w-[220px] flex justify-between px-[7px] py-[2px] items-center cursor-pointer hover:px-[10px] hover:border-2 transition-hover duration-150 ">
          <div className='font-medium'>Class</div>
          <div><img src="https://cdn-icons-png.flaticon.com/512/666/666201.png" alt="Class" className=' w-[20px]' /></div>
        </div>
        <div className="border-1 rounded-[10px] w-[220px] flex justify-between px-[7px] py-[2px] items-center cursor-pointer hover:px-[10px] hover:border-2 transition-hover duration-150 ">
          <div className='font-medium'>Calander</div>
          <div><img src="https://cdn-icons-png.flaticon.com/512/2738/2738392.png" alt="Calander" className='w-[20px]'/></div>  
        </div>
        <div className="border-1 rounded-[10px] w-[220px] flex justify-between px-[7px] py-[2px] items-center cursor-pointer hover:px-[10px] hover:border-2 transition-hover duration-150 ">
          <div className='font-medium'>About</div>
          <div><img src="https://static.thenounproject.com/png/1876966-200.png" alt="about" className=' w-[20px]'/></div>
        </div>
        <div className="border-1 rounded-[10px] w-[220px] flex justify-between px-[7px] py-[2px] items-center cursor-pointer hover:px-[10px] hover:border-2 transition-hover duration-150 ">
          <div className='font-medium'>Logout</div>
          <div><img src="https://cdn-icons-png.flaticon.com/512/992/992680.png" alt="logout" className=' w-[20px]' /></div>
        </div>
      </div>

      <div className=" bg-white flex flex-col items-center gap-[22px] py-[10px] sm:w-[0px] w-[50px] transition-all duration-300" >    
        <div className="flex justify-center hover:p-[5px] hover:bg-gray-300 hover:rounded-[10px] transition-hover duration-150"><img src="https://cdn-icons-png.flaticon.com/512/25/25694.png" alt="Home" className=' w-[20px] hover:w-[25px] transition-hover duration-150 '/></div>
        <div className="flex justify-center hover:p-[5px] hover:bg-gray-300 hover:rounded-[10px] transition-hover duration-150"><img src="https://cdn-icons-png.flaticon.com/512/666/666201.png" alt="Class" className=' w-[20px] hover:w-[25px] transition-hover duration-150 ' /></div>
        <div className="flex justify-center hover:p-[5px] hover:bg-gray-300 hover:rounded-[10px] transition-hover duration-150"><img src="https://cdn-icons-png.flaticon.com/512/2738/2738392.png" alt="Calander" className='w-[20px] hover:w-[25px] transition-hover duration-150 '/></div>
        <div className="flex justify-center hover:p-[5px] hover:bg-gray-300 hover:rounded-[10px] transition-hover duration-150"><img src="https://static.thenounproject.com/png/1876966-200.png" alt="about" className=' w-[20px] hover:w-[25px] transition-hover duration-150 '/></div>
        <div className="flex justify-center hover:p-[5px] hover:bg-gray-300 hover:rounded-[10px] transition-hover duration-150"><img src="https://cdn-icons-png.flaticon.com/512/992/992680.png" alt="logout" className=' w-[20px] hover:w-[25px] transition-hover duration-150 ' /></div>
      </div>
    </>
  )
}

function MainContent(){
  return(

    <div className='flex flex-col flex-1'>
      <div className='h-[120px]'> <img src="https://t4.ftcdn.net/jpg/05/12/76/37/240_F_512763777_W0CTTeb1SHDt8afMfOlV1NAhCsgcjlVi.jpg" className='w-full'/></div>
      <div className="bg-mist-100 flex-1 sm:flex sm:flex-row justify-center items-center">

        <ImageIsland className='flex justify-center items-center '/>

        <div>

          <HelloIsalnd />

          <div className='sm:flex sm:flex-row sm:items-start flex flex-col justify-center items-center gap-[20px] '>
            <ScheduleIsland/>
            <BoxIsland/>
          </div>

        </div>
        
      </div>
    </div>
  )
}

function ImageIsland(){
  return(
    <div className='flex flex-col border-1 rounded-[10px] sm:w-[150px] text-[9px] justify-center items-center py-[20px] shadow-xl sm:h-[200px] sm:-translate-y-[180px]  relative left-1/2 -translate-x-1/2 sm:left-0 sm:translate-x-0 transition-all duration-300 -translate-y-[80px] sm:mx-[20px] w-[250px] h-[250px] bg-white'>
      <img src="https://plus.unsplash.com/premium_photo-1689568126014-06fea9d5d341?fm=jpg&q=60&w=3000&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8cHJvZmlsZSUyMGltYWdlfGVufDB8fDB8fHww" alt="Profile-Image" className='w-[100px] border rounded-[10px] mb-[15px]' />
      <div className='sm:font-bold  font-bold text-[14px]'>Harkirath Singh</div>
      <div className='sm:font-medium font-bold text-[9px] '>harkirathsingh2000@gmail.com</div>
      <div className='sm:font-medium font-bold text-[12px]'>1234123400</div>
      <div className='sm:font-medium font-bold mt-[5px] text-[12px]'>Rajasthan, India</div>
    </div>
  )
}

function HelloIsalnd(){
  return(
    <div className='flex justify-center items-center sm:flex sm:flex-row sm:justify-start sm:items- '>
    <div className='my-[10px]'>
      <div className='text-gray-400 font-bold text-sm'>Saturday, 19 June, 2026</div>
      <div className='font-bold text-xl'>Good Evening, Harkirath</div>
    </div>
    </div>
  )
}

function ScheduleIsland(){
  return(
    <div className='border rounded-[10px] w-[350px] p-[10px] shadow-xl pb-[10px] bg-white' >

      <div class={'gray-bar'} className='bg-gray-300 flex flex-row justify-between p-[3px] px-[9px] items-center border rounded-[10px] '>

        <div class={'left-side'} className='flex flex-row gap-[7px] justify-center items-center'>
          <img src="https://cdn-icons-png.flaticon.com/512/2738/2738392.png" alt="Calander" className='w-[15px] h-[15px]'/>
          <div className='font-medium'>Saturday, 19 June 2026</div>
          <div className='w-[15px] h-[15px]'><img src="https://cdn-icons-png.flaticon.com/512/2223/2223676.png" alt="Expand" /></div>
        </div>

        <div class={'right-side'} className='flex flex-row gap-[7px]'>
          <div className='w-[15px] hover:bg-gray-400 hover:w-[20px] hover:rounded-[4px] hover:p-[2px] cursor-pointer'><img src="https://cdn-icons-png.flaticon.com/512/109/109618.png" alt="prev"/></div>
          <div className='w-[15px] hover:bg-gray-400 hover:w-[20px] hover:rounded-[4px] hover:p-[2px] cursor-pointer'><img src="https://cdn-icons-png.flaticon.com/512/109/109617.png" alt="next" /></div>
        </div>

      </div>

      <div className='flex flex-col gap-[20px]'>

        <div class={'1st-class'} className='flex flex-row justify-left items-center mb-[-10px] my-[10px] hover:border-3 hover:shadow-xl hover:cursor-pointer transition-hover duration-150'>

          <div class={'left'} className='flex flex-col justify-center items-left border gap-[5px] w-[85px] pl-[5px]'>
            <div className='font-bold text-l'>11:30 AM</div>
            <div className='font-bold text-sm text-gray-400 '>12:30 PM</div>
          </div>

          <div class={'right'} className='border flex-1 pl-[10px]'>
            <div className='flex flex-row justify-left items-center gap-[5px]'>

              <div className='font-bold text-sm text-gray-400 '>
                LIVE
              </div>
              <div className='w-[25px]'>
                <img src="https://cdn-icons-png.flaticon.com/512/564/564054.png" alt="Live-img" />
              </div>

            </div>

            <div className='font-bold'>
              UX Webinar
            </div>
          </div>

        </div>

        <div class={'2nd-class'} className='flex flex-row justify-left items-center mb-[-10px] hover:border-3 hover:shadow-xl hover:cursor-pointer transition-hover duration-150'>

          <div class={'left'} className='flex flex-col justify-center items-left border gap-[5px] w-[85px] pl-[5px]'>
            <div className='font-bold text-l'>12:30 AM</div>
            <div className='font-bold text-sm text-gray-400 '>1:30 PM</div>
          </div>

          <div class={'right'} className='border flex-1 pl-[10px]'>
            <div className='flex flex-row justify-left items-center gap-[5px]'>

              <div className='font-bold text-sm text-gray-400 '>
                UPCOMMING
              </div>
              <div className='w-[25px]'>
                <img src="https://images.vexels.com/media/users/3/318468/isolated/preview/98cc36d8282f8ff23d085993d3a35213-blue-and-gray-video-camera-flat-icon.png?w=360" alt="Live-img" />
              </div>

            </div>

            <div className='font-bold'>
              My First Webinar
            </div>
          </div>

        </div>

        <div class={'3nd-class'} className='flex flex-row justify-left items-center mb-[-10px] hover:border-3 hover:shadow-xl hover:cursor-pointer transition-hover duration-150'>

          <div class={'left'} className='flex flex-col justify-center items-left border gap-[5px] w-[85px] pl-[5px]'>
            <div className='font-bold text-l'>2:30 AM</div>
            <div className='font-bold text-sm text-gray-400 '>3:30 PM</div>
          </div>

          <div class={'right'} className='border flex-1 pl-[10px]'>
            <div className='flex flex-row justify-left items-center gap-[5px]'>

              <div className='font-bold text-sm text-gray-400 '>
                UPCOMMING
              </div>
              <div className='w-[25px]'>
                <img src="https://images.vexels.com/media/users/3/318468/isolated/preview/98cc36d8282f8ff23d085993d3a35213-blue-and-gray-video-camera-flat-icon.png?w=360" alt="Live-img" />
              </div>

            </div>

            <div className='font-bold'>
              My Second Webinar
            </div>
          </div>

        </div>

        <div class={'4nd-class'} className='flex flex-row justify-left items-center  hover:border-3 hover:shadow-xl hover:cursor-pointer transition-hover duration-150'>

          <div class={'left'} className='flex flex-col justify-center items-left border gap-[5px] w-[85px] pl-[5px]'>
            <div className='font-bold text-l'>3:30 AM</div>
            <div className='font-bold text-sm text-gray-400 '>4:30 PM</div>
          </div>

          <div class={'right'} className='border flex-1 pl-[10px]'>
            <div className='flex flex-row justify-left items-center gap-[5px]'>

              <div className='font-bold text-sm text-gray-400 '>
                UPCOMMING
              </div>
              <div className='w-[25px]'>
                <img src="https://images.vexels.com/media/users/3/318468/isolated/preview/98cc36d8282f8ff23d085993d3a35213-blue-and-gray-video-camera-flat-icon.png?w=360" alt="Live-img" />
              </div>

            </div>

            <div className='font-bold'>
              Important Webinar
            </div>
          </div>

        </div>

      </div>

    </div>
  )
}

function BoxIsland(){
  return(
    <div className='border-1 rounded-[15px] shadow-xl w-[350px] sm:w-[250px] p-[10px] aspect-square h-[350px] sm:h-[250px] bg-white mb-[20px] sm:mb-[0px] sm:mr-[20px] mr-[0px]'>

      <div class={'grids'} className='grid grid-cols-2 aspect-square gap-[10px] '>

        <div className='flex flex-col justify-center items-center gap-[5px]'>
  
          <div>
            <img src="https://cdn-icons-png.magnific.com/512/9073/9073255.png" className='w-[50px] border-0 rounded-[10px] cursor-pointer hover:w-[60px] transition-hover duration-200 hover:shadow-xl'/>
          </div>
          <div className='text-center sm:text-[10px] text-[14px] font-bold '>
            Scheduale a Webinar
          </div>
        
        </div>

        <div className='flex flex-col justify-center items-center gap-[5px]'>
  
          <div>
            <img src="https://cdn.vectorstock.com/i/500p/11/46/plus-sign-icon-white-on-blue-vector-3451146.jpg" className='w-[50px] border-0 rounded-[15px] cursor-pointer hover:w-[60px] transition-hover duration-200 hover:shadow-xl'/>
          </div>
          <div className='text-center sm:text-[10px] text-[14px] font-bold '>
            Join a Webinar
          </div>
        
        </div>

        <div className='flex flex-col justify-center items-center gap-[5px]'>
  
          <div>
            <img src="https://clipart-library.com/2023/square-blue-zoom-logo-icon-transparent-background-316317992324078m5qhhg.png" className='w-[50px] border-0 rounded-[10px] cursor-pointer hover:w-[60px] transition-hover duration-200 hover:shadow-xl'/>
          </div>
          <div className='text-center sm:text-[10px] text-[14px] font-bold '>
            Scheduale a Webinar
          </div>
        
        </div>

      </div>
    </div>
  )
}
