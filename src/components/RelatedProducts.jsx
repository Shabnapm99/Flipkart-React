import React from 'react'

function RelatedProducts({relatedProduct}) {
    return (

            <div className=' w-[50%] flex justify-center'>
                <div className='border border-gray-300 w-[70%] aspect-square flex justify-center py-2 cursor-pointer'>
                    <img className='max-w-full max-h-full object-contain' src={relatedProduct?.image}/>

                </div>
            </div>

       
    )
}

export default RelatedProducts