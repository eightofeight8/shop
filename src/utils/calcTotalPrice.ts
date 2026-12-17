import type { ICartProduct } from "../types"

const calcTotalPrice = (carts: ICartProduct[]): number =>{
    let num = carts.reduce((acc, elem)=>(
        acc + +elem.price * elem.amount
    ), 0)
    return +num.toFixed(2)
}
export default calcTotalPrice