import { useRouter } from "next/navigation"
import Ratings from "./shared/Ratings"
import { useState } from "react"

const ProductCard = ({products}:{products:any}) => {
 
  const router = useRouter()

  return (
    <div>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <div className="border border-green-400 p-2 w-60" onClick={()=>router.push(`/product/${products.id}`)}>
        <div>
       <img 
      
        src={products.image} 
        alt={products.title}
        width={240}
        height={240}
        style={{objectFit:'contain'}}
      />

        </div>
    
         <h1 className="font-bold ">{products.title}</h1>
      <p>{`${products.description.substring(0,60)}...`}</p>
      <Ratings rating={products.rating}/>
      <p className="font-bold text-2xl">{`$${products.price}`}</p>

      </div>
    

    </div>
  )
}

export default ProductCard