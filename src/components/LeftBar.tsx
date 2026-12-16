import type { Category, SortType } from "../types/products"

interface LeftBarProps{
  filterName: string
  categories: Category[]
  setFilterName: (
    value: string
  ) => void
  sort: SortType
  setSort: (
    value: SortType
  ) => void
}

function LeftBar({filterName, categories, setFilterName, sort, setSort}: LeftBarProps){

    return(
        <div className='w-90 h-[88%] bg-white fixed top-28 left-3 p-5 flex flex-col'>
          {/* sort part */}
          <p className='text-4xl mb-5'>Sort</p>
          <div
            onClick={() => setSort(
              sort === 'none' 
                ? 'lowToHigh'
                : sort === 'lowToHigh' ? 'highToLow' : 'none')} 
            className='flex bg-gray-800 text-gray-100 w-28 h-10 items-center justify-center mb-8 rounded-md cursor-pointer
                      hover:ring-1 hover:ring-gray-700 hover:bg-gray-700'>
            <p className='text-2xl mr-2'>Price </p>
            <svg
              className="w-6 h-6"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path className={sort === 'lowToHigh' ? 'text-gray-500' : 'text-white'} d="M7 20V4 M3 8L7 4L11 8" />
              <path className={sort === 'highToLow' ? 'text-gray-500' : 'text-white'} d="M17 4V20 M13 16L17 20L21 16" />
            </svg>            
          </div>
          {/* filter part */}
          <p className='text-4xl mb-2'>Filter</p>
          <div className='overflow-y-auto min-h-0 flex-1  overscroll-contain'>
            <div onClick={() => setFilterName('all')}  className='flex items-center mt-4 cursor-pointer'>
              {filterName === 'all'
                 ? <button className='cursor-pointer border-1 w-4 h-4 mt-1 rounded-md bg-amber-300 hover:scale-90'></button>
                 : <button className='cursor-pointer border-1 w-4 h-4 mt-1 rounded-md hover:bg-amber-100  hover:scale-90'></button>}
              <span className='ml-3 text-2xl'>All</span>
            </div>
            {categories.map((category) =>           
              <div key={category.slug} onClick={() => setFilterName(category.slug)} className='flex items-center mt-4 cursor-pointer'>
                {filterName === category.slug
                 ? <button className='cursor-pointer border-1 w-4 h-4 mt-1 rounded-md bg-amber-300  hover:scale-90'></button>
                 : <button className='cursor-pointer border-1 w-4 h-4 mt-1 rounded-md hover:bg-amber-100  hover:scale-90'></button>}
                <span className='ml-3 text-2xl'>{category.name}</span>
              </div>)}            
          </div>
        </div>
    )
}

export default LeftBar
        