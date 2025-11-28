import React from 'react'

function ErroPage(props) {
  return (
    <div className='w-full h-screen bg-black opacity-25 flex justify-center items-center'>
        <div className='text-white font-bold text-2xl'>
            {props.text}
        </div>

    </div>
  )
}

export default ErroPage