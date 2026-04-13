"use client";
import { useSupabase } from "@/lib/supabase/hooks/useSupabase";
import Image from "next/image";
import React, { useEffect } from "react";
import Link from 'next/link';
import CategoryWiseProduct from "./shared/CategoryWiseProduct";
const HomePage = () => {
  const {
    mensProduct,
    getMensClothingFromSupabase,
    womensProduct,
    getWomensClothingFromSupabase,
  } = useSupabase();
  useEffect(() => {
    getMensClothingFromSupabase();
    getWomensClothingFromSupabase();
  }, []);

  return (
    <div>
      <Image
        src="https://m.media-amazon.com/images/I/61Z5DaOEVeL._SX3000_.jpg"
        alt="amazon"
        width={2000}
        height={1000}
      />
      <h1 className="font-bold text-3xl mt-5 ml-5">Mens Products</h1>
      <div className="grid grid-cols-4 gap-3 ml-70 w-[70%]">
       
        {mensProduct.map((item: any) => {
          return <Link key={item.id} href={`/product/${item.id}`}>
            <CategoryWiseProduct product={item}/>
          </Link>
        })}
        
      </div>
       <h1 className="font-bold text-3xl mt-10 ml-5">Women's Products</h1>
      <div className="grid grid-cols-4 gap-3 ml-70 w-[70%]">
       
        {womensProduct.map((item: any) => {
          return <Link key={item.id} href={`/product/${item.id}`}>
            <CategoryWiseProduct product={item}/>
          </Link>
        })}
        
      </div>
    </div>
  );
};

export default HomePage;
