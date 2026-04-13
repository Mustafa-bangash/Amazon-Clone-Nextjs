"use client";
import { useSupabase } from "@/lib/supabase/hooks/useSupabase";
import { log } from "console";
import Image from "next/image";
import { useParams } from "next/navigation";
import React, { useEffect } from "react";
import Ratings from "./shared/Ratings";
import AddtoCart from "./AddtoCart";

const SingleProduct = ({ singleProduct }: { singleProduct: any }) => {
  return (
    <div className="flex justify-between gap-2">
     
          {singleProduct.map((val: any) => {
        return (
          <div className="flex" key={val.id}>
          <div className="ml-25 mt-10 flex">
            <img src={val.image} alt={val.title} width={500} height={400} />
            <div className="ml-12 w-[80%]">
                <h1 className="font-bold">{val.title}</h1>
                <p>{val.description}</p>
                <Ratings rating={val.rating}/>
                <h1 className="text-2xl font-bold">${val.price}</h1>
                
            </div>
          </div>
           <AddtoCart product={val}/>
           </div>
        );
      })}

   
      
    
    </div>
  );
};

export default SingleProduct;
