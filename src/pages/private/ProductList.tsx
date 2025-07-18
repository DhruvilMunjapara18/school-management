import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { Images } from '../../assets'
import Button from '../../components/ui-components/Button'
import InputField from '../../components/ui-components/InputField'
import Table from '../../components/ui-components/Table';
import Pagination from '../../components/ui-components/Pagination'

const ProductList = () => {

    const Tabledata= [
        {
            sku: '302012',
            category: 'Bag & Pouch',
            stock: 10,
            price: '$121.00',
            status: 'Low Stock',
            statusClass: 'bg-orange-100 text-orange-600',
            added: '29 Dec 2022',
        },
        {
            sku: '302011',
            category: 'Watch',
            stock: 204,
            price: '$590.00',
            status: 'Published',
            statusClass: 'bg-green-100 text-green-600',
            added: '24 Dec 2022',
        },
        {
            sku: '302002',
            category: 'Watch',
            stock: 48,
            price: '$125.00',
            status: 'Draft',
            statusClass: 'bg-gray-200 text-gray-600',
            added: '12 Dec 2022',
        },
        {
            sku: '301901',
            category: 'Audio',
            stock: 401,
            price: '$348.00',
            status: 'Published',
            statusClass: 'bg-green-100 text-green-600',
            added: '21 Oct 2022',
        },
        {
            sku: '301900',
            category: 'Smartphone',
            stock: 120,
            price: '$607.00',
            status: 'Published',
            statusClass: 'bg-green-100 text-green-600',
            added: '21 Oct 2022',
        },
        {
            sku: '301881',
            category: 'Shoes',
            stock: 432,
            price: '$234.00',
            status: 'Published',
            statusClass: 'bg-green-100 text-green-600',
            added: '21 Oct 2022',
        },
        {
            sku: '301643',
            category: 'PC Desktop',
            stock: 0,
            price: '$760.00',
            status: 'Out of Stock',
            statusClass: 'bg-red-100 text-red-600',
            added: '19 Sep 2022',
        },
        {
            sku: '301600',
            category: 'Shoes',
            stock: 347,
            price: '$400.00',
            status: 'Published',
            statusClass: 'bg-green-100 text-green-600',
            added: '19 Sep 2022',
        },
        {
            sku: '301555',
            category: 'Toys',
            stock: 299,
            price: '$812.00',
            status: 'Published',
            statusClass: 'bg-green-100 text-green-600',
            added: '19 Sep 2022',
        },
        {
            sku: '301002',
            category: 'Beauty',
            stock: 38,
            price: '$123.00',
            status: 'Draft',
            statusClass: 'bg-gray-200 text-gray-600',
            added: '10 Aug 2022',
        },
        {
            sku: '301002',
            category: 'Beauty',
            stock: 38,
            price: '$123.00',
            status: 'Draft',
            statusClass: 'bg-gray-200 text-gray-600',
            added: '10 Aug 2022',
        },

    ];
    const [currentPage, setCurrentPage] = useState(1);
    const itemsPerPage = 10;
    const totalPages = Math.ceil(Tabledata.length / itemsPerPage);
    const paginatedData = Tabledata.slice(
        (currentPage - 1) * itemsPerPage,   // start page
        currentPage * itemsPerPage            // end page 
    );

    const start = (currentPage - 1) * itemsPerPage + 1;
    const end = Math.min(currentPage * itemsPerPage, Tabledata.length)

    return (
        <>
            <div className='bg-[#F9F9FC] h-auto  overflow-y-auto'>
                <div className='px-6 pt-8 '>
                    <h1 className='text-[24px] font-[500]  text-[#333843]'>Product</h1>
                    <div className='flex  justify-between items-center'>
                        <div className='breadcrumb flex items-center gap-2'>
                            <Link to="#" className='text-[14px] text-[#5C59E8] font-[500]'>Dashboard</Link>
                            <img src={Images.right_arrow} alt="right arrow" className='w-[6px] h-[10px] ' />
                            <Link to="#" className='text-[14px] text-[#5C59E8] font-[500]'>Product List</Link>
                        </div>
                        <div className='flex justify-between items-center'>
                            <Button variant='primary' icon={Images.add_icon} >Add Product</Button>
                        </div>
                    </div>

                    {/* search bar */}
                    <div className='pt-6 flex justify-between'>
                        {/* left search bar */}
                        <div>
                            <InputField type='text' placeholder='Search product...' name='text' className='' icon={Images.search_icon} />
                        </div>
                        <div className='flex gap-2'>
                            <Button variant='calender' icon={Images.calender_icon} >Select Dates</Button>
                            <Button variant='calender' icon={Images.filter_icon} >Filters</Button>
                        </div>
                    </div>

                    <Table data={paginatedData} />
                    <div className='bg-white  rounded-md px-6 py-5  flex justify-between mb-8'>
                        <div className='   '>
                            <p className='text-[14px] font-[500] text-[#667085]'>Showing {start} - {end} from {Tabledata.length}</p>
                        </div>

                        {/* pagination */}
                        <div>
                            <Pagination
                                currentPage={currentPage}
                                totalPages={totalPages}
                                onPageChange={setCurrentPage}
                            />
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}

export default ProductList;
