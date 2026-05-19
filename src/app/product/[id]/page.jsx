"use client"


import React from 'react'

import {useParams} from 'next/navigation'

const Product = () => {

  const params = useParams();




  return (
    <div>
      <h1>This is the Product Page no {params.id}
      </h1>
    </div>
  )
}

export default Product
  