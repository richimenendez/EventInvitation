import React, { useEffect, useState } from 'react'
import './ImageContainer.css'
import Fondo from '../../assets/images/KarenCanche2.jpg' 
import Fondo2 from '../../assets/images/KarenCanche_.jpg'

export default function ImageContainer({children, image='0', imagesrc}) {
  const [background, setbackground] = useState(Fondo)

  useEffect(() => {
    if (imagesrc)
      setbackground(imagesrc)
    else if (image === '1')
      setbackground(Fondo2) 
  }, [image, imagesrc])

  return (
    <div className='h-screen w-full place-content-center bg-cover bg-center '
  style={{ backgroundImage: `url(${background})` }}>
        {children}
    </div> 
  )
}
