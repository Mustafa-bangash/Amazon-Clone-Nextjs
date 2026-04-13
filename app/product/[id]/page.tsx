"use client"
import SingleProduct from '@/components/SingleProduct'
import { useSupabase } from '@/lib/supabase/hooks/useSupabase';
import { useParams } from 'next/navigation';
import React, { useEffect } from 'react'

const page = () => {
      const {id} = useParams()
        const { idProducts, getSingleProductFromSupabase} = useSupabase();
        useEffect(()=>{
          getSingleProductFromSupabase(Number(id))
        },[])
  return (
    <div>
      <SingleProduct singleProduct={idProducts}/>
     
    </div>
  )
}

export default page
