
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faStar } from '@fortawesome/free-solid-svg-icons'
import { useEffect, useState } from 'react';
import {useNavigate} from 'react-router-dom'
import NavBar from './NavBar';
import FilterDiv from './FilterDiv';

function ProductListCard() {

    const [products, setProducts] = useState([{}]);
    const navigate = useNavigate();

    async function fetchProduct() {
        let response = await fetch(`https://fakestoreapi.com/products`);
        let products = await response.json();
        setProducts(products);

    }

    useEffect(() => {
        fetchProduct();
    }, []);

    // function handleClick(){
    //     alert(`You selected ${props.title}`)
    // }

    return (
        <div>

            <main className='bg-gray-200 box-border flex justify-between'>
                <FilterDiv />


                <section className='my-2 basis-3/4'>
                    <div className='bg-white flex flex-col'>
                        <div className='flex gap-2 lg:gap-5 items-center m-2'>
                            <p className='font-semibold text-[8px] md:[10px] lg:text-base'>Mobiles</p>
                            <p className='text-[8px] md:[10px] lg:text-[13px] text-gray-500'>(Showing 1 – 24 products of 867 products)</p>
                        </div>
                        {
                            products.map((product) =>
                                <div className="border border-gray-200 flex justify-between px-0 py-5 gap-5 md:gap-0 cursor-pointer" key={product.id} onClick={()=>{
                                    navigate(`/products/${product.id}`)
                                }}>
                                    {/* Image container */}
                                    <div className=" basis-1/4 flex flex-col items-start gap-5 w-1/4 pl-8">
                                        <div className="w-30 h-30 md:h-40 md:w-40 flex items-center justify-center">
                                            <img src={product?.image} alt='product image' className='max-w-full max-h-full object-contain' />
                                        </div>
                                        <div className="flex gap-2">
                                            <input type='checkbox'></input>
                                            <span className="text-[7px] md:text-[9px] lg:text-[12px]">Add to Compare</span>

                                        </div>

                                    </div>

                                    {/* Details and description */}
                                    <div className="basis-2/4 flex flex-col gap-4">
                                        <div id="title">
                                            <p className="text-sm md:text-base lg:text-lg font-bold mb-1">{product?.title}</p>
                                            <div className="flex items-center gap-5">
                                                <button className="bg-green-700 rounded-md w-11 h-5 text-white text-[9px] lg:text-[11px] font-medium flex justify-center items-center gap-1.5">{product?.rating?.rate}
                                                    <FontAwesomeIcon icon={faStar} />
                                                </button>
                                                <p className="text-gray-500 font-medium text-[7px] md:text-[9px] lg:text-[13px]">{product?.rating?.rate} Ratings & {product?.rating?.count} Reviews</p>
                                            </div>
                                        </div>

                                        <p className='text-[8px] md:[10px] lg:text-[12px] mt-2 font-medium'>{product?.category?.toUpperCase()}</p>
                                        <p className='text-[7px] md:text-[9px] lg:text-[13px]'>{product?.description}</p>
                                    </div>

                                    {/* Price details */}
                                    <div className='basis-1/4 pr-10'>
                                        <div className="flex items-center gap-6">
                                            <h2 className="text-[18px] lg:text-[24px]  font-medium">₹{product?.price}</h2>
                                            <div className="w-19"><img src='https://static-assets-web.flixcart.com/fk-p-linchpin-web/fk-cp-zion/img/fa_9e47c1.png'></img>
                                            </div>
                                        </div>
                                        <div>
                                            <div className="flex gap-3">
                                                <p className="text-gray-500 line-through text-[7px] md:text-[9px] lg:text-sm">₹{product?.price * 2}</p>
                                                <p className="text-green-700 font-medium text-[7px] md:text-[9px] lg:text-sm">50% off</p>
                                            </div>
                                            <p className="text-green-600 text-[7px] md:text-[9px] lg:text-sm font-medium">Super Deals</p>
                                            <p className="text-[7px] md:text-[9px] lg:text-sm">Upto <span className="font-bold">₹{product?.price / 2}</span> off on Exchange</p>
                                        </div>
                                    </div>

                                </div>

                            )
                        }
                    </div>
                </section>
            </main>
        </div>






    )
}

export default ProductListCard;