
// import './App.css'
import {  BrowserRouter as Router, Routes ,Route} from 'react-router-dom';
import Dashboard_Layout from './layout/Dashboard_Layout';
import Login from './pages/public/Login';
import Form_Layout from './layout/Form_Layout';
import Table_Layout from './layout/Table_Layout';
import CustomerLayout from './layout/CustomerLayout';

function App() {

  return (
    <>
      <Router>
            <Routes>
              <Route path='/' element={<Login/>}/> 
               <Route path="/dashboard" element={<Dashboard_Layout/>} />  
               <Route path='/form'  element={<Form_Layout/>} /> 
               <Route path='/table'  element={<Table_Layout/>} /> 
               <Route path='/customer' element={<CustomerLayout/>} />
            </Routes>
      </Router>
    </>
  )
}

export default App;
