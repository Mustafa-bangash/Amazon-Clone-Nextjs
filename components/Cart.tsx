"use client";
import React from "react";
import ShoppingCart from "./ShoppingCart";
import ProceedToBuy from "./ProceedToBuy";
import { useAppDispatch, useAppSelector } from "@/lib/supabase/hooks/redux";
import { getCart } from "@/Redux/CartSlice";

const Cart = () => {
  const cartItems = useAppSelector(getCart);
  const dispatch = useAppDispatch();
  let totalItems = 0;
  let subTotal = 0;
 
  cartItems.forEach((elem: any, idx: any) => {
    totalItems += elem.quantity;
    subTotal += Math.round(elem.quantity * elem.price);
  });
  return (
    <div className="bg-[#e9edee] w-[100%] min-h-[810px] pt-5">
      <div className="flex">
        <ShoppingCart totalitems={totalItems} subtotal={subTotal}/>
        <div className="w-[20%]">
          <ProceedToBuy  totalitems={totalItems} subtotal={subTotal} />
        </div>
      </div>
    </div>
  );
};

export default Cart;
