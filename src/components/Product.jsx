import { useState, useEffect } from 'react'
import '../App.css'
import NavBar from './NavBar'
import ProductDetailsPage from './ProductDetailsPage'
import { useParams } from 'react-router-dom'
import ProductListCard from './ProductListCard'
import RelatedProducts from './RelatedProducts'
import ErroPage from './ErroPage'

function Product() {

    const [product, setProduct] = useState([{}]);
    const [relatedProducts, setRelatedProducts] = useState([{}]);

    //   let id = Math.floor((Math.random() * 20) + 1);

    let data = useParams();
    console.log(data);
    let id = data.id;
    if (!id) {
        return (
            <ErroPage text='No id found'/>
        )
    }

    async function fetchProduct() {
        try {
            let response = await fetch(`https://fakestoreapi.com/products/${id}`);
            // let response = await fetch(`https://fakestoreapi.com/products`);
            let products = await response.json();
            console.log(products);
            setProduct(products);
        } catch (e) {
            alert(`Error while fetching the data : ${e}`)
            // return(
            //     <ErroPage text={`Error while fetching the data : ${e}`}/>
            // )
        }

    }

    async function fetchRelatedProducts() {
        let response = await fetch(`https://fakestoreapi.com/products`);
        let products = await response.json();
        let slicedProductList = products.slice(14, 19);
        console.log(slicedProductList);
        setRelatedProducts(slicedProductList);

    }

    useEffect(() => {
        fetchProduct();
        fetchRelatedProducts();
    }, [])


    return (
        <>
            <main className='bg-gray-200 box-border'>

                {/* Product Details page */}

                <section className='w-full'>
                    <ProductDetailsPage product={product} />
                </section>



                {/* Product listing section */}

                {/* <section className='mx-2'>
                    <div className='bg-white'>
                        {
                            product.map((item) =>
                                <ProductListCard key={item.id} product={item} />
                            )
                        }
                    </div>
                </section> */}

                {/* Related Products section */}

                <section className='bg-white w-full'>
                    <div className='text-center p-3'>
                        <h2 className='text-2xl font-semibold'>Related Products</h2>
                        <div className='my-5 pl-5 text-center p-3 flex items-center '>
                            {
                                relatedProducts.map((relatedProduct) => {
                                    return (
                                        <RelatedProducts key={relatedProduct.id} relatedProduct={relatedProduct} />

                                    )
                                }
                                )
                            }

                        </div>
                    </div>

                </section >

            </main>

        </>
    )
}

export default Product
