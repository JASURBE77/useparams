import React from 'react'

import Logo from '../assets/logo.png'
import { FiShoppingCart  } from "react-icons/fi";
import { FaRegUser } from "react-icons/fa";
import { CiHeart } from "react-icons/ci";
const Header = () => {
  return (
    <div>
        <header className='bg-[#1B6392] p-5'>
            <div className="container max-w-[100%] w-[85%] mx-auto">
                <nav className='flex items-center justify-between'>
                    <img src={Logo} alt="" />
                    <input className='w-[646px] bg-white px-5 h-[48px]' type="search" placeholder='Search for anything...' />
                    <div className='flex gap-[24px]'>
                        <FiShoppingCart className='text-white text-2xl'  />
                        <CiHeart className='text-white text-2xl'  />
                        <FaRegUser  className='text-white text-2xl' />
                    </div>
                </nav>
            </div>
        </header>
    </div>
  )
}

export default Header