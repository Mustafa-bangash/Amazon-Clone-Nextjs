"use client";
import Image from "next/image";
import { useEffect, useState } from "react";

import amazonlogo from "../public/amazon-logo-2.webp";
import { FaSearch } from "react-icons/fa";
import { BiCart } from "react-icons/bi";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useAppSelector } from "@/lib/supabase/hooks/redux";
import { getCart } from "@/Redux/CartSlice";

import { supabase} from '@/lib/supabase/products'


const Header = () => {
  const cart = useAppSelector(getCart)
  const [user, setUser] = useState<any>("");
  const itemsList = [
    "All",
    "Today's Deals",
    "Gift Cards",
    "Sell",
    "Registry",
    "Prime Video",
    "Customer Service",];
    const router  = useRouter();
    const [query, setQuery] = useState<string>("");
    const searchHandler = ()=>{
      router.push(`/search/${query}`)
    }
    const signOut  = async ()=>{
      const {error} = await supabase.auth.signOut()
      if(error){
        alert(`Facing error while signup, ${error}`)
      }
    }
    useEffect(()=>{
      const getUser = async ()=>{
        const {data:{user}} = await supabase.auth.getUser()
       setUser(user)
      }
      getUser()
     
    },[])
  return (
    <>
      <div className="bg-[#131921] text-white py-2">
        <div className="flex items-center justify-between w-[90%] mx-auto">
          <div className="w-[10%]">
            <Link href={'/'}>
             <Image src={amazonlogo} alt={"logo"} width={150} height={150} />
            </Link>
           
          </div>
          <div className="w-[60%] flex items-center ">
            <input
              value={query}
              onChange={(e)=>setQuery(e.target.value)}
              className="border border-white p-2 w-full bg-white text-black rounded-l-sm outline-none"
              type="text"
              placeholder="Search Amazon.pk"
            />

            <div 
            onClick={searchHandler}
            className="bg-[#febd69] p-1 h-10.5 rounded-r-sm">
              <FaSearch size={30} className="text-black" />
            </div>
          </div>
          <div className="flex items-center w-[25%] justify-between">
            <div className="cursor-pointer">
              <h1 className="text-[15px] hover:underline"
              onClick={()=>{
                router.push('/signin')
              }}>{`${user ? user?.identities[0]?.identity_data?.full_name : "signIn"}`}</h1>
              <h1 className="font-medium text-sm">Account & Lists</h1>
            </div>
            <div className="cursor-pointer">
              <p className="text-l">Returns</p>
              <h1 className="text-l">&Orders</h1>
            </div>
            <div className="cursor-pointer"> 
              <p className="relative top-3 left-5">{cart.length}</p>
              <Link href={'/cart'}>
              <div className="flex">
                <div>
                  <BiCart size={40} />
                </div>
                <h1 className="mt-4 text-l">cart</h1>
              </div>
              </Link>
              
            </div>
          </div>
        </div>
      </div>

      <div className="bg-[#232f3f] text-white p-2 flex justify-between ">
       <div>
       {  itemsList.map((link, idx)=>{
          return(
            <Link key={idx} href={`/${link}`} className="mx-3 hover:border hover:border-white p-2 border border-transparent">
                {link}
            </Link>
          )
             
             
        })}
       </div>
       <div className="mr-3">
        <h1 
        onClick={()=>signOut()}
        className="text-[#Febd69] font-bold cursor-pointer hover:underline">Sign out</h1>
       </div>

</div>
     
    </>
  );
};

export default Header;
