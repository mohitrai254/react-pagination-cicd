import { useEffect, useState } from 'react'
import './App.css'

function App() {

  const [products, setProducts]= useState([]);
  const [currentPage, setCurrentPage]=useState(1);

  const [searchTerm, setSearchTerm]= useState('');
  const [debouncedSearch, setDebouncedSearch]= useState('')

  const handleSeach=(e)=>{
    setSearchTerm(e.target.value)
  }

  useEffect(()=>{
    const timer= setTimeout(() => {
      setDebouncedSearch(searchTerm)
    }, 1000);

    return ()=> clearTimeout(timer)

  },[searchTerm])

  const filteredProducts= products.filter((product)=>product.title.toLowerCase().includes(debouncedSearch.toLowerCase()))

  const fetchProducts=async ()=>{
    const data= await fetch("https://dummyjson.com/products");
    const products= await data.json()
    setProducts(products.products)
  }

  useEffect(()=>{
    fetchProducts();
  },[])
  
  const PRODUCTS_PER_PAGE= 8;
  const totalPages= Math.ceil(filteredProducts.length/PRODUCTS_PER_PAGE);
  
  const startIndex= (currentPage-1) * PRODUCTS_PER_PAGE;
  const endIndex= currentPage * PRODUCTS_PER_PAGE;

  const pages= []
  for (let i=1;i<=totalPages;i++){
    pages.push(i)
  }

  const handleCurrentPage=(page)=>{
    setCurrentPage(page)
  }

  const handleBackArrow=()=>{
    if(currentPage>1)
    setCurrentPage((prev)=>prev-1)
  }

  const handleForwardArrow=()=>{
    if(currentPage<totalPages)
    setCurrentPage((prev)=>prev+1)
  }
  

  return (
    <div className='main-container'>
    <input type="text" className='search-bar' placeholder='Search for products...' onChange={handleSeach} value={searchTerm}/>
    <div className='page-box'>
      <button className='arrow' onClick={handleBackArrow}>{"<"}</button>
    <div className='page-container'>{pages.map((page,i)=>(
      <button className='page' onClick={()=>handleCurrentPage(i+1)}>
        {page}
      </button>
    ))}</div>
     <button className='arrow'onClick={handleForwardArrow}>{">"}</button>
    </div>


      <div className='app-container'>
        {filteredProducts.slice(startIndex, endIndex).map((product)=>(
          <div key={product.id} className="product-container">
            <img src={product.images} alt={product.title}/>
            <div>{product.title}</div>
            <div>{product.price}</div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default App
