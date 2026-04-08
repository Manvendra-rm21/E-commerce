import React from 'react'
import { Link, Outlet } from 'react-router-dom'

const Shop = () => {
  return (
    <div>
      <nav className='bg-gray-200 h-18 flex items-center justify-around'>
       <Link
  className="text-2xl font-bold px-4 py-2 rounded-full border-2 border-transparent hover:bg-gray-100 transition-all duration-300"
  to="men"
>
  Men
</Link>
       <Link
  className="text-2xl font-bold px-4 py-2 rounded-full border-2 border-transparent hover:bg-gray-100 transition-all duration-300"
  to="women"
>
  Women
</Link>
        <Link
  className="text-2xl font-bold px-4 py-2 rounded-full border-2 border-transparent hover:bg-gray-100 transition-all duration-300"
  to="child"
>
  Child
</Link>
      </nav>

      {/* This is where nested pages will render */}
      <Outlet />
    </div>
  )
}

export default Shop