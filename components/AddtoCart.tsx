import React from 'react'
import prime from '../public/prime-logo.png'
import Image from 'next/image'
import { useAppDispatch } from '@/lib/supabase/hooks/redux'
import { addtoCart } from '@/Redux/CartSlice'
import { useRouter } from 'next/navigation'

const AddtoCart = ({product}:{product:any}) => {
  const dispatch = useAppDispatch()
  const router  = useRouter();
  return (
    <div className='border border-gray-300 rounded-md h-fit mt-6  mr-5 ml-6 text-sm w-[30%]'>
      <div className='p-2'>
       <Image src={prime} alt='prime' width={50} height={50}/>
      </div>
    <div className='p-4'>
      <h1> <span className='text-[#147C8F]'>Free delivery </span>Thursday, 21 March, <span className='text-[#147C8F]'>Details</span></h1>
      <h1 className='mt-3'>Or Fastest delivery Tomorrow, 20 March. Order within 15 hrs 53 min. Details</h1>
      <p className='mt-2 text-[#147C8F]'>Deliver to Pakistan</p>
    </div>
    <div className='flex flex-col ml-15 '>
      <button
      onClick={()=>{
        dispatch(addtoCart(product))
      router.push("/cart")
      }}
      
      className='border rounded-2xl w-fit bg-[#fed813] pt-1.5 pb-1.5 border-transparent px-12'>Add to cart</button>
      <button className='border rounded-2xl border-transparent pt-1.5 pb-1.5 mb-2 w-fit px-13.5 bg-[#ffa41d] mt-4'>Buy Now</button>
    </div>
    </div>
  )
}

export default AddtoCart
