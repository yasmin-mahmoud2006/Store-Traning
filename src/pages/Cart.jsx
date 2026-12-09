import React from 'react'
import { Link } from 'react-router-dom'

function Cart() {
  return (
    <div>
      <Link to="/Checkout" className='h-5 text-red border border-gray-500 ml-200 px-5 bg-red-500 text-white'>cart</Link>
    </div>
  )
}

export default Cart;