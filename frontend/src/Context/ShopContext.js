import React, { createContext, useState } from "react";
import all_product from '../Components/Assets/all_product';

export const ShopContext = createContext(null);

const getDefaultCart = ()=>{
    let cart ={};
    for(let index=0 ; index<all_product.length+1; index++){
        cart[index] = all_product.id;

    }
    return cart;
 }



const ShopContextProvider = (props)=>{
    const [cartItems,setCartItems] = useState(getDefaultCart());
    const [filteredProducts, setFilteredProducts] = useState([]);
    
    const addToCart = (itemId)=>{
      setCartItems((prev)=>({...prev,[itemId]:prev[itemId]+1}))
      console.log(cartItems);
      //console.log(itemId);
    }

    const filterProducts = (searchTerm) => {
        const filtered = all_product.filter((product) =>
          product.name.toLowerCase().includes(searchTerm.toLowerCase())
        );
        setFilteredProducts(filtered);
      };

    const removeFromCart = (itemId)=>{
        setCartItems((prev)=>({...prev,[itemId]:prev[itemId]-1}))
      }

      const contextValue = {all_product,cartItems,addToCart,removeFromCart,filteredProducts,filterProducts};

 return (
    <ShopContext.Provider value={contextValue}>
        {props.children}
    </ShopContext.Provider>
 )
}

export default ShopContextProvider;