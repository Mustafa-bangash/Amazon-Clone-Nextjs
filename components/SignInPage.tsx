'use client'
import React from 'react'
import {Auth} from '@supabase/auth-ui-react'
import { supabase} from '@/lib/supabase/products'
import {ThemeSupa } from '@supabase/auth-ui-shared'

const SignInPage = () => {
  return (
    <div className='w-full top-0 absolute bg-white py-12'>
        <div className='w-[25%] mx-auto '>
 <Auth supabaseClient={supabase} appearance={{theme:ThemeSupa}} theme='dark'/>
        </div>
     
    </div>
  )
}

export default SignInPage
