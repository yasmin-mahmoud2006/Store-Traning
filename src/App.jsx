import { BrowserRouter, Routes, Route } from "react-router-dom";
import './App.css'
// import Login from './pages/Login'
// import AdminMain from './pages/main'
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Shop from "./pages/Shop";
import Myorder from "./pages/Myorder";
import Wishlist from "./pages/Wishlist";
import Cart from "./pages/Cart";
import Customer from "./pages/Customer";
import Checkout from "./pages/Checkout";
import Footer from "./components/Footer";

const App = () => {
  return (
    <BrowserRouter>
      <Navbar />
      <main>
        <Routes>
          {/* <Route path='/login' element= {<Login/>} />
          <Route path='/main' element={<AdminMain/>}/>
          <Route path='/' element={<AdminMain/>}/> */}
          <Route path="/" element={<Home />} />
          <Route path="/shop" element={<Shop />} />
          <Route path="/Myorder" element={<Myorder />} />
          <Route path="/wishlist" element={<Wishlist />} />
          <Route path="/Cart" element={<Cart />} />
          <Route path="/Customer" element={<Customer />} />
          <Route path="/Checkout" element={<Checkout />} />
        </Routes>
        <Footer/>
      </main>
    </BrowserRouter>
  );
};
export default App;
