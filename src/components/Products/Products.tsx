import { useGetProducts } from '../../services/products'
import { filterStore } from '../../store/filterStore'
import type { IProduct } from '../../types'
import Pagination from '../Pagination/Pagination'
import Search from '../Search/Search'
import Sort from '../Sort/Sort'
import s from './products.module.scss'
import ProductsItem from './ProductsItem'
import ProductSkeleton from './ProductSkeleton'

const Products = () => {
    const { sortValue, searchValue, currentPage, setCurrentPage, limit, offset, setOffset } = filterStore()

    const { data } = useGetProducts({ sortValue, searchValue, limit, offset })
    console.log(data);
    const products = data && data.results.map((elem: IProduct) => (
        <ProductsItem key={elem.id} {...elem} />
    ))
    const skeleton = [...Array(6)].map((_, i) => (<ProductSkeleton key={i} />))
    const changePage = (num: number) => {
        setCurrentPage(num)
        setOffset(num * limit)
        window.scrollTo({
            top: 0,
            behavior: "smooth",
        })
    }
    return (
        <div className={s.products}>
            <div className={s.products__filter}>
                <h1 className={s.products__title}>Меню</h1>
                <Sort />
                <Search />
            </div>
            <div className={s.products__list}>
                {
                    data
                        ?
                        products
                        :
                        skeleton
                }
            </div>
            {
                data && <Pagination limit={limit} currentPage={currentPage} changePage={changePage} totalCount={data.count} />
            }
        </div>
    )
}

export default Products