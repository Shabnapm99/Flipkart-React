import React from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faShare } from '@fortawesome/free-solid-svg-icons'
import { faStar } from '@fortawesome/free-solid-svg-icons'
import { faCartShopping } from '@fortawesome/free-solid-svg-icons'
import { faBoltLightning } from '@fortawesome/free-solid-svg-icons'

function ProductDetailsPage({ product }) {
    return (
            <div className='lg:px-10 flex flex-col md:flex-row justify-between w-full items-center bg-white pt-4'>
                <div className=' flex flex-col items-center gap-3 md:w-1/3 w-full'>
                    <div className='border border-gray-200 rounded w-1/2 md:w-[90%] py-2 md:py-10 flex justify-center items-center'>
                        <div className='max-w-[50%] md:max-w-[75%] flex justify-center items-center cursor-pointer'>
                            <img src={product.image} alt='product Image' className='max-w-full max-h-full aspect-3/4 object-contain'></img>
                        </div>
                    </div>
                    <div id="buttons" className='w-[90%] flex gap-6 md:gap-4 justify-center md:justify-between items-center text-sm'>
                        <button className='rounded bg-amber-400 h-6 md:h-10 text-white font-semibold flex justify-center items-center gap-1 lg:gap-3 px-4 lg:px-6 cursor-pointer'>

                            <FontAwesomeIcon icon={faCartShopping} className='text-[8px] md:[12px] lg:text-sm' />
                            <p className='text-[8px] md:[12px] lg:text-sm'>ADD TO CART</p>
                        </button>
                        <button className='rounded bg-amber-600 h-6 md:h-10 text-white font-semibold flex justify-center items-center gap-1 lg:gap-3 px-5 lg:px-6 cursor-pointer'>
                            <FontAwesomeIcon icon={faBoltLightning} className='text-[8px] md:[12px] lg:text-sm' />
                            <p className='text-[8px] md:[12px] lg:text-sm'>BUY NOW</p>
                        </button>
                    </div>
                </div>

                <div className='w-full md:w-2/3 md:px-2 px-5 py-2 md:py-0'>
                    <div className=' flex justify-between items-center'>
                        <p className='text-[9px] md:[11px] lg:text-[13px] text-gray-400'>Home {'>'} Mobiles & Accessories {'>'} Mobiles</p>
                        <div className='flex justify-center gap-3 px-3'>
                            <div className='flex gap-2 items-center'>
                                <input type='checkbox'></input>
                                <span className='text-[9px] md:[11px] lg:text-[13px]'>Compare</span>
                            </div>
                            <div className='flex gap-0.5 items-center text-gray-600'>
                                <FontAwesomeIcon icon={faShare} />
                                <span className='text-[9px] md:[11px] lg:text-[13px]'>Share</span>
                            </div>
                        </div>
                    </div>

                    <div className='mt-3'>
                        <h1 className='text-base md:text-lg lg:text-xl mb-2'>{product?.title}</h1>
                        <div className="flex items-center gap-5 mb-1">
                            <button className="bg-green-700 rounded-md w-13 h-6 text-white text-[7px] md:[10px] lg:text-[11px] font-medium flex justify-center items-center gap-1.5">
                                {product?.rating?.rate}
                                {/* Optional chaining */}
                                <FontAwesomeIcon icon={faStar} />
                            </button>
                            <p className="text-gray-500 font-medium text-[9px] md:[11px] lg:text-[13px]">{product?.rating?.rate} Ratings & {product?.rating?.count} Reviews</p>
                            <img src='https://static-assets-web.flixcart.com/fk-p-linchpin-web/fk-cp-zion/img/fa_9e47c1.png' className='w-17'></img>
                        </div>
                        <div className=''>
                            <p className='text-[9px] md:[11px] lg:text-[13px] text-green-700 font-medium' >Extra ₹40 off</p>
                            <div className='flex items-center gap-3 mb-2'>
                                <p className='text-base md:text-lg lg:text-2xl font-bold'>₹{product?.price}</p>
                                <p className='text-[10px] md:[12px] lg:text-sm text-gray-500 line-through'>₹150</p>
                                <p className='text-[10px] md:[12px] lg:text-sm text-green-700 font-medium'>30% off</p>

                            </div>
                            <p className='text-[10px] md:[12px] lg:text-base m-2 font-medium'>{product?.category}</p>
                            <p className='text-[8px] md:[10px] lg:text-[12px]'>+ ₹29 Protect Promise Fee <span className='text-blue-400'>Learn more</span></p>
                            <p className='text-[8px] md:[10px] lg:text-[12px]'>Secure delivery by 22 Nov, Saturday</p>

                        </div>

                        <div className='w-1/2 h-[150px] mt-5'>
                            <div className=' border h-full border-gray-300 flex flex-col rounded text-sm'>
                                <div className='w-full h-1/3 border-b border-gray-300 flex justify-between items-center px-3 bg-blue-50 rounded-t'>
                                    <div className='flex gap-4'>
                                        <input type='radio' id='buyOptions1'></input>
                                        <label htmlFor='buyOptions1' name='buyOptions' className='text-[8px] md:[10px] lg:text-[12px]'>Buy without Exchange</label>

                                    </div>
                                    <p className='font-medium text-[8px] md:[10px] lg:text-[12px]'>₹{product?.price}</p></div>
                                <div className='w-full h-2/3 flex flex-col justify-center gap-4'>
                                    <div className='flex justify-between px-3 text-gray-400'>
                                        <div className='flex gap-4'>
                                            <input type='radio' id='buyOptions2'></input>
                                            <label htmlFor='buyOptions2' name='buyOptions' className='text-[8px] md:[10px] lg:text-[12px]'>Buy with Exchange</label>
                                        </div>

                                        <p className='font-medium text-[8px] md:[10px] lg:text-[12px]'>up to ₹6,999 off</p>
                                    </div>
                                    <p className='text-[8px] md:[10px] lg:text-[12px] text-red-600 px-10'>Enter pincode to check if exchange is available</p>

                                </div>

                            </div>

                        </div>
                    </div>

                    {/* HighLights */}

                    <div className='flex flex-col gap-5 mt-5 items-start'>
                        <div className='flex gap-12'>
                            <div className='flex gap-10'>
                                <p className='text-109px] md:[12px] lg:text-sm font-medium text-gray-500'>Description</p>
                                <p className='text-[9px] md:[11px] lg:text-[13px]'>{product.description}</p>

                            </div>

                        </div>

                    </div>

                </div>
            </div>
            

       

    )
}

export default ProductDetailsPage