  import { useDispatch } from 'react-redux';
import './App.css'
import Header from './header';
import Productcart from './product';
import { allclearItem } from './redux/slice';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import Cartlist from './cartkist';
import Footer from './footer';
  function App(){
    const dispatch=useDispatch()
  return (
    <div>
      <BrowserRouter> 
     
      
      <Header/>
       
       
      <Routes>
        <Route path='/' element={<Productcart/>}/>


        
        <Route path='/cart' element={<Cartlist/>}/>
        
        
      </Routes>
      <Footer/>
      </BrowserRouter>
    </div>
  )
 }
 export default App;