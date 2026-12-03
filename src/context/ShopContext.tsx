"use client";
import { createContext,useContext,useEffect,useMemo,useState,ReactNode } from "react";
type ShopState={cart:Record<string,number>;wishlist:string[];compare:string[];addToCart:(id:string)=>void;changeQty:(id:string,n:number)=>void;toggleWishlist:(id:string)=>void;toggleCompare:(id:string)=>void;removeFromCart:(id:string)=>void;clearCart:()=>void};
const Context=createContext<ShopState|null>(null);
export function ShopProvider({children}:{children:ReactNode}){
 const [cart,setCart]=useState<Record<string,number>>({}),[wishlist,setWishlist]=useState<string[]>([]),[compare,setCompare]=useState<string[]>([]);
 useEffect(()=>{try{setCart(JSON.parse(localStorage.getItem("ss-cart")||"{}"));setWishlist(JSON.parse(localStorage.getItem("ss-wishlist")||"[]"));setCompare(JSON.parse(localStorage.getItem("ss-compare")||"[]"));}catch{}},[]);
 useEffect(()=>{localStorage.setItem("ss-cart",JSON.stringify(cart));},[cart]);
 useEffect(()=>{localStorage.setItem("ss-wishlist",JSON.stringify(wishlist));},[wishlist]);
 useEffect(()=>{localStorage.setItem("ss-compare",JSON.stringify(compare));},[compare]);
 const value=useMemo(()=>({cart,wishlist,compare,addToCart:(id:string)=>setCart(p=>({...p,[id]:(p[id]||0)+1})),changeQty:(id:string,n:number)=>setCart(p=>{const c={...p};if(n<=0)delete c[id];else c[id]=n;return c;}),toggleWishlist:(id:string)=>setWishlist(p=>p.includes(id)?p.filter(x=>x!==id):[...p,id]),toggleCompare:(id:string)=>setCompare(p=>p.includes(id)?p.filter(x=>x!==id):p.length>=3?p:[...p,id]),removeFromCart:(id:string)=>setCart(p=>{const c={...p};delete c[id];return c;}),clearCart:()=>setCart({})}),[cart,wishlist,compare]);
 return <Context.Provider value={value}>{children}</Context.Provider>;
}
export function useShop(){const value=useContext(Context);if(!value)throw new Error("useShop must be used inside ShopProvider");return value;}
