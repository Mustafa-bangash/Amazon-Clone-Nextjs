import React from 'react'

const SubTotal = ({totalitems,left,subtotal}:{totalitems:any,left:boolean, subtotal:any}) => {
  return (
   
            <h1 className={`${left ? 'flex justify-start text-sm mt-2' : 'flex justify-end text-2xl'} mr-3 `}>Subtotal ({totalitems}): <span className="font-bold ">$ {subtotal}</span></h1>

    
  )
}

export default SubTotal
