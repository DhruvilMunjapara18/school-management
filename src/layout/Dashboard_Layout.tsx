import React, { useState } from 'react'
import Sidebar from '../components/Sidebar'
import Header from '../components/Header'
import DashBoardCard from '../components/Dashboard_Card'

const Dashboard_Layout: React.FC = () => {
  const [sidebarOpen, setSideBarOpen] = useState<boolean>(true)
  return (
    <>
      <div className='flex '>
        <Sidebar sidebarOpen={sidebarOpen} />
        <div className='w-full'>
          <Header toggleicon={()=>setSideBarOpen(!sidebarOpen) } />
          <DashBoardCard />
        </div>
      </div>
    </>
  )
}

export default Dashboard_Layout;
