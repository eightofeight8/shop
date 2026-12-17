import { create } from 'zustand'
import { devtools } from 'zustand/middleware'
import type { ICartProduct, IProduct } from '../types'
import calcTotalPrice from '../utils/calcTotalPrice'
const text = localStorage.getItem('cart') 
const data: ICartProduct[] | [] = text ? JSON.parse(text) : []
const total = data.reduce((acc, elem)=>{
  return acc + +elem.price * elem.amount
}, 0)

interface ICartStore {
  cart: ICartProduct[],
  addToCart: (product: IProduct) => void
  minusItem: (id: number)=> void
  removeItem: (id: number) => void
  totalPrice: number,
}

export const cartStore = create<ICartStore>()(
  devtools((set) => ({
    cart: data,
    addToCart: (product)=>{
        set((state)=> {
          const {cart} = state;
          const find = cart.find((elem)=> elem.id == product.id)
          let newCart = cart;
          if (find) {
            newCart = cart.map((elem )=>(
                elem.id == product.id ? {...elem, amount: elem.amount + 1} : elem
              ))
          } else {
            newCart =  [...state.cart, {...product, amount: 1}]
          }
          return {cart: newCart, totalPrice: calcTotalPrice(newCart)}
        })
    },
    minusItem: (id)=>{
      set((state)=>{
         const {cart} = state;
         let newCart = cart.map((elem)=>(
          elem.id == id  && elem.amount > 1 ? {...elem, amount: elem.amount - 1} : 
          elem
         ))
        return {cart: newCart, totalPrice: calcTotalPrice(newCart)}
      })
    },
    removeItem: (id)=>{
      set((state)=>{
        const {cart} = state;
        let newCart = cart.filter((elem)=>(
          elem.id != id 
        ))
        return {cart: newCart, totalPrice: calcTotalPrice(newCart)}
      })
    },
    totalPrice: total
  })),
)