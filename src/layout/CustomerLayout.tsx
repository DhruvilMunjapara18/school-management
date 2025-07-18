import React, { useState } from 'react'
import Sidebar from '../components/Sidebar'
import Header from '../components/Header'
import CustomerDetails from '../pages/private/CustomerDetails'


const CustomerLayout:React.FC = () => {
    const [sidebarOpen, setSideBarOpen] = useState<boolean>(true)
  return (
     <>
         <div className="flex">
            <div>
                <Sidebar sidebarOpen={sidebarOpen} />
            </div>
            <div className='w-full h-screen overflow-auto'>
                <Header toggleicon={()=>setSideBarOpen(!sidebarOpen) }/>
                <CustomerDetails/>
            </div>
          </div>
       </>
  )
}

export default CustomerLayout;
