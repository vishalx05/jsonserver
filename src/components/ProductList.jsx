import React, { useCallback, useEffect, useState } from 'react'
import useFetch from '../hooks/useFetch';
const ProductList = () => {
    // const [products,setProducts]=useState([]);
    const [url,setUrl]=useState("http://localhost:5000/products")

   const {data:products}= useFetch(url)
   console.log(products)
    // console.log(products)
    // const fetchProducts=useCallback(async()=>{
    //     const response=await fetch(url)
    //     const data=await response.json()
    //     setProducts(data)
    //   },[url])

    // useEffect(()=>{

    //   fetchProducts()


    // },[fetchProducts])
  return (
    <section className=''>
      <div>

      <button onClick={()=>setUrl("http://localhost:5000/products")}>All</button>
      <button onClick={()=>setUrl("http://localhost:5000/products?in_stock=true")}>In_stock</button>
      </div>

      { products &&
        products.map((product)=>(
          <div className='' key={product.id}>

          <p>{product.name}</p>
          <p>{product.price}</p>
          <p>{product.in_stock ? "In_stock" :"not in Stock"}</p>
          <hr />
          </div>
        ))
      }

    </section>
  )
}

export default ProductList