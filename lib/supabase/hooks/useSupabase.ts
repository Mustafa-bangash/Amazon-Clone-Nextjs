import { useState } from "react";
import { supabase } from "../products";

export const useSupabase = () => {
  const [products, setproducts] = useState<any>([]);
  const [filterData, setFilterData] = useState<any>([]);
  const [idProducts, setIdProducts] = useState<any>([]);
  const [mensProduct, setMensProduct] = useState<any>([]);
  const [womensProduct, setwomensProduct] = useState<any>([]);
  const getDataFromSupabase = async () => {
    const { data, error } = await supabase.from("products").select("*");
    if(data){
        setproducts(data);
        console.log(data);
    }
    else{
        console.log(error)
    }

    
  };

  const getFilteredDataFromSupabase = async(query:string) => {
   
   const {data, error}  = await supabase.from("products").select("*").or(`title.ilike.%${query}%, description.ilike.%${query}%, category.ilike.%${query}%`);

   if(data){
    setFilterData(data);
    console.log(data);
   }
   else{
    console.log(error)
   }
  }

  const getSingleProductFromSupabase = async(id:number)=>{
    const {data,error} = await supabase.from("products").select("*").eq('id', id);
    if(data){
      setIdProducts(data);
    }
    else{
      console.log(error)
    }
  }

  const getMensClothingFromSupabase = async()=>{
    const {data,error} = await supabase.from("products").select("*").ilike('category' , `men's clothing`)
    if(data){
      setMensProduct(data)
    }
    else{
      console.log(error)
    }
  }

  const getWomensClothingFromSupabase = async ()=>{
    const {data, error} = await supabase.from("products").select('*').ilike('category', `women's clothing`)
     if(data){
      setwomensProduct(data)
    }
    else{
      console.log(error)
    }
  }
  return {
    products, 
    getDataFromSupabase,
    filterData,
    getFilteredDataFromSupabase,
    idProducts,
    getSingleProductFromSupabase,
    mensProduct,
    getMensClothingFromSupabase,
    womensProduct,
    getWomensClothingFromSupabase

  };
};
