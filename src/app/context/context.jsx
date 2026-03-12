"use client";

import axios from "axios";
import { createContext, useEffect, useState } from "react";

export const StoreContext = createContext(null);

export default function ContextProvider({ children }) {
  const [product, setProduct] = useState([]);
  const [cart, setCart] = useState([]);
  const [ToCart, setToCart] = useState([])
  useEffect(() => {
    axios
      .get("https://dummyjson.com/products?limit=100")
      .then((res) => {
        setProduct(res.data.products); 
      })
      .catch((err) => console.log(err));
  }, []);
  function CartDetails(id){
     const item = product.find((prod)=> prod.id === id)
     setCart([item])
  }
    function addToCart(id){
     const item = product.find((prod)=> prod.id === id)
     const CarTItem = ToCart.find((cp)=> cp.id === id)
     if(CarTItem){
      setToCart(
        ToCart.map((cp) => cp.id === id ? {...cp, qty: cp.qty + 1} : cp)
      )
      return false;
     }
     setToCart([...ToCart, {...item, qty: 1}])
  }

   const increaseQty = (id) => {
      setToCart(
        ToCart.map((cp) => cp.id === id ? {...cp, qty: cp.qty + 1} : cp)
      )
  };
  const decreaseQty = (id) => {
    setToCart(
        ToCart.map((cp) => cp.id === id ? {...cp, qty: cp.qty - 1} : cp).filter(item => item.qty > 0)
      )
  };
 function removeHandler(id){
   const items = ToCart.filter((item)=> item.id !== id)
   setToCart(items)
 }

 
  return (
    <StoreContext.Provider value={{ removeHandler,product , CartDetails, cart, addToCart, ToCart, increaseQty,decreaseQty}}>
      {children}
    </StoreContext.Provider>
  );
}
