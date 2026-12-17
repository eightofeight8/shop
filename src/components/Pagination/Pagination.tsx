import ReactPaginate from 'react-paginate';
import s from './pagination.module.scss'
import type { FC } from 'react';

interface IPaginationProps {
    totalCount: number,
    changePage: (num: number)=>void,
    limit: number,
    currentPage: number
}

const Pagination: FC<IPaginationProps> = ({totalCount, changePage, currentPage, limit}) => {
    const ReactPaginateComponent = (ReactPaginate as unknown as { default: typeof ReactPaginate }).default
    const total = Math.ceil( totalCount / limit )
  return (
    <ReactPaginateComponent
        breakLabel="..."
        nextLabel=">"
        onPageChange={(page)=>{changePage(page.selected);}}
        pageRangeDisplayed={3}
        pageCount={total}
        previousLabel="<"
        className={s.pagination}
        forcePage={currentPage}
        activeLinkClassName={s.active}
        // renderOnZeroPageCount={null}
      />
  )
}

export default Pagination