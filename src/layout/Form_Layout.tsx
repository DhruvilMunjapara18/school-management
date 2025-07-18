import React, { useState } from 'react'
import Sidebar from '../components/Sidebar';
import Header from '../components/Header';
import Form from '../pages/private/Form';


const Form_Layout: React.FC = () => {
      const [sidebarOpen, setSideBarOpen] = useState<boolean>(true)
    
    return (
        <>
          <div className="flex">
            <div>
                <Sidebar sidebarOpen={sidebarOpen} />
            </div>
            <div className='w-full h-screen overflow-auto'>
                <Header toggleicon={()=>setSideBarOpen(!sidebarOpen) }/>
                <Form/>
            </div>
          </div>
        </>

    )
}

export default Form_Layout;
