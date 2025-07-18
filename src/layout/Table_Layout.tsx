
import Sidebar from '../components/Sidebar';
import Header from '../components/Header';
import ProductList from '../pages/private/ProductList';
import { useState } from 'react';

const Table_Layout = () => {
          const [sidebarOpen, setSideBarOpen] = useState<boolean>(true)
    
  return (
     <>
          <div className="flex">
            <div>
                <Sidebar sidebarOpen={sidebarOpen} />
            </div>
            <div className='w-full h-screen overflow-auto'>
                <Header toggleicon={()=>setSideBarOpen(!sidebarOpen) }/>
                <ProductList/>
            </div>
          </div>
        </>

  )
}

export default Table_Layout;
