"use client";
import React from "react";
import Image from "next/image";
import Ratings from "./Ratings";
const CategoryWiseProduct = ({ product }: { product: any }) => {
  let val =1
  return (
    <div className="mt-15">
      <div className="border border-gray-300">
        
        <div>
          <Image src={product.image} alt={product.title} width={250} height={200} />
        </div>
        <div className="flex p-2 w-50 flex-col">
            <p>{product.title}</p>
            <Ratings rating={product}/>
        </div>
      </div>
      <hr className="text-[#dddddd]" />
    </div>
  );
};

export default CategoryWiseProduct;
