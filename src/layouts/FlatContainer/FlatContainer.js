import React from 'react'

export default function FlatContainer({children}) {
  return (
    <div className='h-screen w-full text-center place-content-evenly bg-rosao flex flex-col'>
        {children}
    </div> 
  )
}
