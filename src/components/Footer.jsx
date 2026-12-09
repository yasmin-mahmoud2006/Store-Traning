import { Link } from "react-router-dom";
import { Globe, MessageCircle, Heart, Zap } from "lucide-react";

function Footer() {
  return (
    <footer className="w-full bg-gray-50 dark:bg-gray-900 border-t border-gray-200 dark:border-gray-800 px-20 py-10 m-5">
      <div className="flex flex-col lg:flex-row justify-between gap-10">

        <div className="flex flex-col gap-3">
          <div className="flex items-center gap-2 text-blue-900 dark:text-white">
            <Zap size={30} />
            <span className="text-xl font-semibold">Koda Store</span>
          </div>
          <p className="text-sm text-gray-600 dark:text-gray-300 max-w-[250px]">
            Shop the future, delivered today. Premium products at the best prices with fast delivery across Egypt.
          </p>
        </div>

        <div className="flex flex-col gap-2">
          <h3 className="font-semibold text-gray-900 dark:text-white mb-1">Quick Links</h3>
          <Link to="/shop" className="text-sm text-gray-600 dark:text-gray-300 hover:text-blue-900">Shop</Link>
          <Link to="/Myorder" className="text-sm text-gray-600 dark:text-gray-300 hover:text-blue-900">My Orders</Link>
          <Link to="/wishlist" className="text-sm text-gray-600 dark:text-gray-300 hover:text-blue-900">Wishlist</Link>
          <Link to="/Customer" className="text-sm text-gray-600 dark:text-gray-300 hover:text-blue-900">Profile</Link>
        </div>

        <div className="flex flex-col gap-2">
          <h3 className="font-semibold text-gray-900 dark:text-white mb-1">Follow Us</h3>
          <div className="flex items-center gap-3">
            <a href="#" className="w-9 h-9 rounded-full bg-white dark:bg-gray-800 flex items-center justify-center shadow shadow-sm hover:text-blue-900"><Globe size={18} /></a>
            <a href="#" className="w-9 h-9 rounded-full bg-white dark:bg-gray-800 flex items-center justify-center shadow shadow-sm hover:text-blue-900"><MessageCircle size={18} /></a>
            <a href="#" className="w-9 h-9 rounded-full bg-white dark:bg-gray-800 flex items-center justify-center shadow shadow-sm hover:text-blue-900"><Heart size={18} /></a>
          </div>
        </div>
      </div>

      <div className="border-t border-gray-200 dark:border-gray-800 mt-8 pt-4 text-center text-sm text-gray-500 dark:text-gray-400">
        © 2026 KODA STORE. All rights reserved.
      </div>
    </footer>
  );
}
export default Footer;