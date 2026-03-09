import React from 'react'
import { Outlet } from 'react-router'
import Navbar from '../Pages/Shared/Navbar/Navbar'
import Footer from '../Pages/Shared/Footer/Footer'

export default function RootLayout() {
  return (
    <div className='max-w-7xl mx-auto'>
      <Navbar></Navbar>
        <Outlet></Outlet>
        <Footer></Footer>
    </div>
  )
}
