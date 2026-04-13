'use client'
import React from 'react'
import amazonlogo from "../public/amazon-logo.png"
import Image from 'next/image'
import { FaLock } from "react-icons/fa";
import { useAppSelector } from '@/lib/supabase/hooks/redux';
import { getCart } from '@/Redux/CartSlice';
import OrderSummary from './OrderSummary';
const Checkout = () => {
  const cart = useAppSelector(getCart)
  return (
    <div className='absolute top-0 w-full p-30 bg-white flex justify-between'>
    <div className='w-[1400px] '>
      <div className='flex justify-between border-b border-gray-400 pb-5 w-[70%] mx-auto'>
        <div>
          <Image src={amazonlogo} alt="amazon logo" width={150} height={150}/>
        </div>
        <div className='font-extrabold text-2xl'>
          Checkout
        </div>
        <div>
             <FaLock size={"30px"} className='text-gray-400'/>
        </div>
      </div>
      <div className='w-[70%] mx-auto py-2 border-b border-gray-300'>
        <div className='flex justify-between w-[50%]'>
        <h1 className='font-bold text-lg'>1. Delivery Address</h1>
         <p className='text-sm'>
          Mustafa Bangash <br/>
          My Appartment <br/>
          Bangash Colony <br/>
          Hangu, Thall <br/>
          Add delivery instructions
        </p>
        </div>
      
      </div>
      <div className='w-[70%] mx-auto'>
        <h1 className='font-bold text-lg'>2. Items and delivery</h1>
        <div className='flex justify-between flex-col w-[50%] pt-5'>
        
        {
          cart.map((product:any)=>{
            return (
              <div key={product.id} className='flex justify-between gap-10 py-3'>
                <div className='w-[330px] '>
                 <Image src={product.image} alt={product.title} width={150} height={150}/>
                </div>
                <div>
                  <p className='font-bold text-xl'>{product.title}</p>
                  <h1 className='text-xl font-bold'>Price: <span className='font-bold text-2xl'>{product.price}</span></h1>
                </div>
              
              </div>
            )
          })
        }
        </div>
      
      </div>
    </div>
    <div className='border h-fit w-[17%] ml-2 rounded-l p-5 border-gray-300 mt-15'>
      <OrderSummary/>
    </div>
    </div>
  )
}

export default Checkout
