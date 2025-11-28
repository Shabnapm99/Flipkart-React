import React from 'react'
import {BrowserRouter,Routes,Route} from 'react-router-dom'
import Home from './components/Home'
import Product from './components/Product'
import ProductDetailsPage from './components/ProductDetailsPage'
import ProductListCard from './components/ProductListCard'
import NavBar from './components/NavBar'
import Footer from './components/Footer'


const App = () => {
  return (
    <BrowserRouter>

    {/* Header and navigation comes here */}
    <NavBar/>

    <Routes>
      <Route     path='/' element={<Home/>}/>
      <Route     path='/products/' element={<ProductListCard/>}/>
      <Route     path='/products/:id' element={<Product/>}/>

    </Routes>

     {/* Footer comes here */}
     <Footer/>

    </BrowserRouter>
    // // <Product/>
    
  )
}

export default App