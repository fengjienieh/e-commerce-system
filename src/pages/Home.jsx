import { useState } from 'react'
import ItemList from '../components/ItemList.jsx'
import LeftBar from '../components/LeftBar.jsx'
import Header from '../components/Header.jsx'
import '../App.css'

function Home({productsList, cartIDList, categories, setCartIDList, ChangeQuantity}) {

    const[filterName, setFilterName] = useState('all')
    const[sort, setSort] = useState('none')
    const[searchValue, setSearchValue] = useState('')

    const finalDisplay = productsList
        .filter((item) => item.category === filterName || filterName === 'all')
        .filter((item) => item.title.toLowerCase().includes(searchValue.toLowerCase().trim()))
        .sort((a, b) => 
            sort === 'none' 
            ? 0
            : sort === 'lowToHigh' ? a.price - b.price : b.price - a.price)

    function AddtoCart(addingItem){
        setCartIDList(prev => [...prev, {id: addingItem.id, quantity: 1, stock: addingItem.stock}])
    }

  return(
    <>
        <Header
            setSearchValue = {setSearchValue}
            cartIDList = {cartIDList}/>
            
        <div className="w-full h-auto bg-gray-100">
            <LeftBar 
            filterName = {filterName} 
            categories = {categories} 
            setFilterName = {setFilterName}
            sort = {sort}
            setSort = {setSort}/>
            

            {/* item card div */}
            <div className='w-full flex flex-wrap pl-95 pt-28 min-h-screen'>
                <ItemList
                    finalDisplay = {finalDisplay}
                    cartIDList = {cartIDList}
                    AddtoCart = {AddtoCart}
                    ChangeQuantity = {ChangeQuantity}/>
            </div>
        </div>
    </>
  )

}

export default Home
