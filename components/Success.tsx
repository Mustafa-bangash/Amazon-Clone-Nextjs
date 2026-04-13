"use client"
import { useAppSelector } from '@/lib/supabase/hooks/redux'
import { getCart } from '@/Redux/CartSlice'
import Image from 'next/image'
import Link from 'next/link'
import React from 'react'

const Success = () => {
    const cart = useAppSelector(getCart)
  return (
    <div className='absolute top-0 w-full bg-white py-12'>
      <div className='text-center'>
        <h1>Thankyou for ordering with amazon.pk</h1>
        <div>
            <h1 className='font-bold py-3 underline'>Order Details</h1>
            {
                cart.map((product:any)=>{
                    return (
                        <div>
                        <div className='flex justify-center items-center gap-5 mt-13'>
                            <Image src={product.image} width={100} height={100} alt='img'/>
                            <div className='font-bold'>
                                <h1>{product.title}</h1>
                                <h1>{product.price}</h1>
                            </div>
                            
                        </div>
                        <div className='my-15'> 
                         <Link href={'/'} className='bg-amber-300 rounded-md p-3 '>
                            check more products
                            </Link>
                        </div>
                        
                        </div>
                    )
                })
            }
        </div>
      </div>
    </div>
  )
}

export default Success
