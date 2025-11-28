import React, { useEffect, useState } from 'react'
import NavBar from './NavBar'
import Footer from './Footer';
import { useNavigate } from 'react-router-dom';

const Home = () => {

    const [products, setProducts] = useState([{}]);
    const navigate = useNavigate();

    async function fetchProduct() {
        let response = await fetch(`https://fakestoreapi.com/products`);
        let data = await response.json();
        let topDealProducts = data.slice(1, 6);
        setProducts(topDealProducts);

    }

    useEffect(() => {
        fetchProduct();
    }, []);

    return (
        <div>
            {/* Navigation bar */}
            

            <main className='bg-gray-200 box-border flex flex-col items-center'>

                {/* Categories */}

                <section className='my-2 mx-4 w-[98%] h-[22vh] bg-white flex justify-center gap-1'>

                    <div className=' w-[10%] aspect-square flex justify-center items-center'>
                        <div className='flex flex-col items-center justify-center gap-2 w-[50%] aspect-square'>
                            <img src='https://rukminim1.flixcart.com/fk-p-flap/128/128/image/e00302d428f5c7be.png?q=100' alt='categoryImage' className='max-w-full max-h-full object-contain' />
                            <p className='text-[12px] font-semibold'>Minutes</p>
                        </div>
                    </div>

                    <div className=' w-[10%] aspect-square flex justify-center items-center'>
                        <div className='flex flex-col items-center justify-center gap-2 w-[50%] aspect-square'>
                            <img src='https://rukminim1.flixcart.com/fk-p-flap/128/128/image/5f2ee7f883cdb774.png?q=100' alt='categoryImage' className='max-w-full max-h-full object-contain' />
                            <p className='text-[12px] font-semibold'>Mobiles & Tablets</p>
                        </div>
                    </div>

                    <div className=' w-[10%] aspect-square flex justify-center items-center' >
                        <div className='flex flex-col items-center justify-center gap-2 w-[50%] aspect-square'>
                            <img src='https://rukminim1.flixcart.com/fk-p-flap/128/128/image/ff559cb9d803d424.png?q=100' alt='categoryImage' className='max-w-full max-h-full object-contain' />
                            <p className='text-[12px] font-semibold'>Fashion</p>
                        </div>
                    </div>

                    <div className=' w-[10%] aspect-square flex justify-center items-center' >
                        <div className='flex flex-col items-center justify-center gap-2 w-[50%] aspect-square'>
                            <img src='https://rukminim1.flixcart.com/fk-p-flap/128/128/image/af646c36d74c4be9.png?q=100' alt='categoryImage' className='max-w-full max-h-full object-contain' />
                            <p className='text-[12px] font-semibold'>Electronics</p>
                        </div>
                    </div>

                    <div className=' w-[10%] aspect-square flex justify-center items-center'>
                        <div className='flex flex-col items-center justify-center gap-2 w-[50%] aspect-square'>
                            <img src='https://rukminim1.flixcart.com/fk-p-flap/128/128/image/1788f177649e6991.png?q=100' alt='categoryImage' className='max-w-full max-h-full object-contain' />
                            <p className='text-[12px] font-semibold'>Home & Furniture</p>
                        </div>
                    </div>

                    <div className=' w-[10%] aspect-square flex justify-center items-center'>
                        <div className='flex flex-col items-center justify-center gap-2 w-[50%] aspect-square'>
                            <img src='https://rukminim1.flixcart.com/fk-p-flap/128/128/image/e90944802d996756.jpg?q=100' alt='categoryImage' className='max-w-full max-h-full object-contain' />
                            <p className='text-[12px] font-semibold'>TV's & Appliances</p>
                        </div>
                    </div>

                    <div className=' w-[10%] aspect-square flex justify-center items-center'>
                        <div className='flex flex-col items-center justify-center gap-2 w-[50%] aspect-square'>
                            <img src='https://rukminim1.flixcart.com/fk-p-flap/128/128/image/3c647c2e0d937dc5.png?q=100' alt='categoryImage' className='max-w-full max-h-full object-contain' />
                            <p className='text-[12px] font-semibold'>Flight Bookings</p>
                        </div>
                    </div>

                    <div className=' w-[10%] aspect-square flex justify-center items-center'>
                        <div className='flex flex-col items-center justify-center gap-2 w-[50%] aspect-square'>
                            <img src='https://rukminim1.flixcart.com/fk-p-flap/128/128/image/b3020c99672953b9.png?q=100' alt='categoryImage' className='max-w-full max-h-full object-contain' />
                            <p className='text-[12px] font-semibold'>Beauty & Food</p>
                        </div>
                    </div>

                    <div className=' w-[10%] aspect-square flex justify-center items-center'>
                        <div className='flex flex-col items-center justify-center gap-2 w-[50%] aspect-square'>
                            <img src='https://rukminim1.flixcart.com/fk-p-flap/128/128/image/e730a834ad950bae.png?q=100' alt='categoryImage' className='max-w-full max-h-full object-contain' />
                            <p className='text-[12px] font-semibold'>Grocery</p>
                        </div>
                    </div>

                </section>

                {/* banner carousal */}

                <section className='my-2 mx-4 w-[98%] md:h-[42vh] h-[30vh] bg-white'>
                    {/* <marquee behavior="alternate" onMouseOver="this.stop()" onMouseOut="this.start()">
                        <img src="https://picsum.photos/450/300/?random" />
                        <img src="https://picsum.photos/451/300/?random" />
                        <img src="https://picsum.photos/452/300/?random" />
                        <img src="https://picsum.photos/453/300/?random" />
                        <img src="https://picsum.photos/454/300/?random" />
                        <img src="https://picsum.photos/455/300/?random" />
                    </marquee> */}
                    <div className='relative'>
                        <img src="https://rukminim1.flixcart.com/fk-p-flap/3240/540/image/174373372acd5130.jpg?q=60" alt="" />
                        <div className='absolute top-1/2 left-0 w-7 h-14 bg-gray-200 rounded-e-sm flex justify-center items-center text-xl font-bold text-gray-600 pr-1 -translate-y-1/2 cursor-pointer'>{`<`}</div>
                        <div className='absolute top-1/2 right-0 w-7 h-14 bg-gray-200 rounded-s-sm flex justify-center items-center text-xl font-bold text-gray-600 pl-1 -translate-y-1/2 cursor-pointer'>{`>`}</div>
                    </div>
                </section>
                <section className=" my-2 mx-4 w-[98%] flex justify-between gap-3">
                    <div className='w-full md:w-[85%] bg-white'>
                        <h2 className='m-3 text-2xl font-semibold'>Top Deals</h2>
                        <div className='grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3 p-2'>
                            {
                                products.map((product) => {
                                    return (

                                        <div className='px-2 flex flex-col items-center cursor-pointer' key={product.id} onClick={()=>{
                                            navigate('/products/')
                                        }}>
                                            <div className='w-[150px] h-[150px] aspect-square flex items-center justify-center'>
                                                <img src={product.image} className='max-w-full max-h-full object-contain hover:scale-105 ' />
                                            </div>

                                            <p className='text-sm'>{product.category}</p>
                                            <p className='font-medium text-sm'>From ₹{product.price}</p>

                                        </div>

                                    )
                                })
                            }
                        </div>
                    </div>
                    <div className='w-[15%] cursor-pointer hidden md:block'>
                        <img src='https://rukminim1.flixcart.com/fk-p-flap/1060/1620/image/ce3cf81edb760559.jpg?q=60' className='max-w-full max-h-full object-contain' />
                    </div>
                </section>
            </main>
           
        </div>

    )
}

export default Home