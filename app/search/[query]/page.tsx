"use client";

import SearchResults from '@/components/SearchResults';
import { useSupabase } from '@/lib/supabase/hooks/useSupabase';

import { useParams } from 'next/navigation'

import { useEffect } from 'react';


const page = () => {
  const {query }= useParams()
  const {filterData, getFilteredDataFromSupabase} = useSupabase()
  useEffect(()=>{
    getFilteredDataFromSupabase(query.toString())
  },[])
  console.log(filterData);
  return (
    <div>
      <SearchResults filterData={filterData}/>
    </div>
  )
}

export default page
