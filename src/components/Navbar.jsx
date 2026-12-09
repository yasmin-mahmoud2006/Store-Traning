import { Link } from "react-router-dom";
import { Search, Moon, Heart, ShoppingCart,User, Menu } from "lucide-react";
import { useState } from "react";
import { useTheme } from "../context/ThemeContext";

function Navbar() {
  const[openSearch, setOpenSearch] = useState(false)
  const{theme, toggleTheme} = useTheme();
  const [openMenu, setOpenMenu] = useState(false);

  return (
    <header className="w-full relative bg-white dark:bg-gray-900 border-b border-gray-100 dark:border-gray-800 px-20 py-3 m-5 flex items-center justify-between  ">
      <Link to="/" className="flex items-center gap-2">
        <img src="/logo.jpeg" alt="KODA STORE" className="h-12" />
      </Link>

      <nav className="hidden lg:flex items-center gap-2 bg-gray-50 rounded-full px-2 py-2 border border-gray-200 dark:border-gray-700 shadow shadow-sm font-semibold sm-mx-[15px] bg-gray-50 dark:bg-gray-800">
        <Link to="/" className="whitespace-nowrap px-5 py-2 rounded-full text-white bg-blue-600 text-gray-600 dark:text-gray-300 text-[18px] ">Home</Link>
        <Link to="/shop" className="whitespace-nowrap px-5 py-2 rounded-full text-sm text-gray-600 dark:text-gray-300 text-[16px] hover:text-blue-900 hover:bg-white dark:hover:bg-gray-100">Shop</Link>
        <Link to="/Myorder" className="whitespace-nowrap px-5 py-2 rounded-full text-sm text-gray-600 dark:text-gray-300 text-[15px] hover:text-blue-900 hover:bg-white dark:hover:bg-gray-100">My Orders</Link>
        <Link to="/wishlist" className="whitespace-nowrap px-5 py-2 rounded-full text-sm text-gray-600 dark:text-gray-300 text-[15px] hover:text-blue-900 hover:bg-white dark:hover:bg-gray-100 ">Wishlist</Link>
      </nav>
      {openMenu && (
        <div className="lg:hidden absolute top-full left-0 w-full bg-white dark:bg-gray-900 shadow-md flex flex-col gap-2 p-4">
          <Link to="/" className="px-4 py-2 text-gray-600 dark:text-gray-300">Home</Link>
          <Link to="/shop" className="px-4 py-2 text-gray-600 dark:text-gray-300">Shop</Link>
          <Link to="/Myorder" className="px-4 py-2 text-gray-600 dark:text-gray-300">My Orders</Link>
          <Link to="/wishlist" className="px-4 py-2 text-gray-600 dark:text-gray-300">Wishlist</Link>
        </div>
      )}

      <div className="flex items-center gap-3">
        <button className="w-10 h-10 rounded-full bg-gray-50 dark:bg-gray-800 flex items-center justify-center shadow shadow-md hover:text-blue-900 hover:bg-white" onClick={()=> setOpenSearch(!openSearch)}><Search size={18}/></button>
        {openSearch && (
          <input type="text" placeholder="Search..." className="outline-none border border-gray-800 dark:border-gray-300 rounded-full px-3 py-1 shadow shadow-sm"/>
          )}
        <button className="w-10 h-10 rounded-full bg-gray-50 dark:bg-gray-800 flex items-center justify-center shadow  hover:text-blue-900 hover:bg-white" onClick={toggleTheme}><Moon size={18}/></button>
        <Link to="/Wishlist" className="relative w-10 h-10 rounded-full bg-gray-50 dark:bg-gray-800 flex items-center justify-center shadow shadow-sm hover:text-blue-900 hover:bg-white"><Heart size={18}/> </Link>
        <Link to="/Cart" className="relative w-10 h-10 rounded-full bg-gray-50 dark:bg-gray-800 flex items-center justify-center shadow shadow-sm hover:text-blue-900 hover:bg-white"><ShoppingCart size={18}/></Link>
        <Link to="/Customer" className="flex items-center gap-2 rounded-full border border-gray-200 dark:border-gray-700 px-4 py-2 text-sm text-gray-700 dark:text-gray-200 shadow shadow-md hover:text-blue-900 hover:bg-white"><User size={18}/> Customer</Link>
        <button className="lg:hidden flex items-center gap-2  px-4 py-2 text-sm " onClick={() => setOpenMenu(!openMenu)}><Menu size={20}/> </button>
      </div>
    </header>
  );
}

export default Navbar;