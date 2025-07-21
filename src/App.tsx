import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import Login from './pages/authpages/Login';
import PrivateLayout from './pages/authlayout/PrivateLayout';
import DashBoardCard from './components/common/Dashboard_Card';
import Product from './components/form/Product';
import ProductList from './pages/private/ProductList';
import CustomerDetails from './pages/private/CustomerDetails';


function App() {
  return (
    <>
      <Router>
        <Routes>
          <Route path='/login' element={<Login />} />
          <Route path='/' element={<PrivateLayout />}>
            <Route path="/dashboard" element={<DashBoardCard/>} />
            <Route path='/product' element={<Product />} />
            <Route path='/product-list' element={<ProductList />} />
            <Route path='/customer-details' element={<CustomerDetails />} />
          </Route>
        </Routes>
      </Router>
      <ToastContainer position='top-center' autoClose={3000} closeOnClick draggable/> 
    </>
  )
}

export default App;
