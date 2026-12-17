import type { IProduct } from "../types";
import api from "./api";
import {
  useQuery,
  type UseQueryResult,
} from '@tanstack/react-query'

interface IUseGetProducts {
    sortValue: string | undefined
    searchValue: string
    limit: number
    offset: number
}

export const useGetProducts = ({sortValue, searchValue, limit, offset}: IUseGetProducts)=>{
    return useQuery({
        queryKey: ['products', sortValue, searchValue, limit, offset],
        queryFn: ()=> api.get(`/products?ordering=${sortValue}&search=${searchValue}&limit=${limit}&offset=${offset}`),
        select: (response)=> response.data
    })
}

export const useGetProductById = (id: string | undefined): UseQueryResult<IProduct> => {
    return useQuery({
        queryKey: ['product', id],
        queryFn: ()=> api.get(`/products/${id}`),
        select: (response)=> response.data
    })
}