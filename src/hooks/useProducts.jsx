import { useState, useEffect } from 'react'

function useProducts(){

    const[productsList, setProductsList] = useState([])
    const[categories, setCategories] = useState([])  

    const [productsLoading, setProductsLoading] = useState(true)
    const [categoriesLoading, setCategoriesLoading] = useState(true)
    const loading = productsLoading || categoriesLoading
    const [error, setError] = useState(null)
    
    //get products from dummyJSON
    useEffect(() => {
        async function getProducts() {
            try{
                const response = await fetch('https://dummyjson.com/products?limit=0')
                if (!response.ok) {
                    throw new Error(`HTTP error: ${response.status}`)
                }
                const data = await response.json()
                setProductsList(data.products)
            }catch{
                setError('Failed to load products')
            }finally {
            setProductsLoading(false)
            }
        }
        getProducts()
    },[])

    useEffect(() => {
        fetch('https://dummyjson.com/products/categories')
        .then(res => {
            if (!res.ok) {
                throw new Error(`HTTP error: ${res.status}`)
            }
            return res.json()
        })
        .then(data => {setCategories(data)})
        .catch(() => setError('Failed to load categories'))
        .finally(() => setCategoriesLoading(false))
    },[])



    return { productsList, categories, loading, error }
}

export default useProducts