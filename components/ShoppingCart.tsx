"use client";
import { useAppDispatch, useAppSelector } from "@/lib/supabase/hooks/redux";
import {
  clearAllCart,
  decrementQuantity,
  getCart,
  incrementQuantity,
  removeFromCart,
} from "@/Redux/CartSlice";
import Image from "next/image";
import { MdOutlineDelete } from "react-icons/md";
import { RiAddLine } from "react-icons/ri";

import React, { useState } from "react";
import SubTotal from "./shared/SubTotal";

const ShoppingCart = ({totalitems,subtotal} :{totalitems:number, subtotal:number} ) => {
  const cartItems = useAppSelector(getCart);
  const dispatch = useAppDispatch();
 
 
  
  return (
    <div className="bg-white w-[60%] mx-[10%]">
      <div className="p-5">
        <h1 className="text-3xl">Shopping Cart</h1>
      </div>
      <p className="flex justify-end mr-4 text-[#55595a]">Price</p>
      <hr className="text-[#dddddd]" />

      {cartItems.map((product: any, idx: any) => {
        return (
          <div key={idx} className="flex justify-between">
            <div className="left-imgDiv flex gap-6">
              <div className="m-4">
                <Image
                  src={product.image}
                  alt={product.title}
                  width={150}
                  height={100}
                />
              </div>
              <div className="pt-3">
                <h1>{product.title}</h1>
                <p className="text-[13px] pt-3">
                  <span>Color</span>:Black
                </p>
                <p className="text-[13px] pt-3 pb-3">
                  <span>Size</span>:34
                </p>
                <p className="text-[13px] pb-3">
                  <span>Style</span>:Good design
                </p>
                <button
                  onClick={() => {
                    dispatch(removeFromCart(product.id));
                  }}
                  className="mb-2 text-white bg-[#cc0d39] p-1 "
                >
                  Remove
                </button>
                <div className="flex ">
                  <div className="flex items-center gap-5 border-[#f8d72a] border-3 rounded-2xl justify-center w-fit px-5">
                    <button
                      onClick={() => {
                      product.quantity > 1 &&  dispatch(decrementQuantity(product));
                      }}
                      className="text-3xl"
                    >
                      -
                    </button>
                    <p>{product.quantity}</p>
                    <button
                      onClick={(e) => {
                        dispatch(incrementQuantity(product));
                      }}
                    >
                      <RiAddLine size={20} />
                    </button>
                  </div>
                  <div className="flex items-center justify-between w-fit gap-6 cursor-pointer pt-2 pb-3 pl-3">
                    <button className="text-[13px] cursor-pointer hover:underline hover:underline-offset-2 text-[#406d94]">
                      Delete
                    </button>
                    <button className="text-[13px]  cursor-pointer hover:underline hover:underline-offset-2 text-[#406d94]">
                      Save for later
                    </button>
                    <button className="text-[13px] cursor-pointer hover:underline hover:underline-offset-2 text-[#406d94]">
                      {" "}
                      Share
                    </button>
                  </div>
                </div>
              </div>
            </div>
            <div className="right-pricediv ml-67 mt-4  w-[20%] flex flex-col items-end">
              <div className="flex items-center gap-3">
                <p className="text-white bg-[#cc0d39] w-fit p-1 text-[13px]">
                  13% off
                </p>
                <p className="text-[#cc0d39] text-[13px] font-bold">
                  Limited time deal
                </p>
              </div>
              <div>
                <h1 className="font-bold text-2xl">${product.price}</h1>
              </div>
            </div>
            <hr className="text-[#dddddd]" />

           
          </div>
        );
      })}
      <h1 className="text-red-500 font-bold text-xl pl-4 cursor-pointer"
      onClick={()=>{
        dispatch(clearAllCart())
      }}>Clear All Cart</h1>
      
      <SubTotal totalitems = {totalitems} subtotal = {subtotal} left={false}/>
      
    </div>
  );
};

export default ShoppingCart;
