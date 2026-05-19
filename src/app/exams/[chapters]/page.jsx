import React from 'react'

const page = async({params}) => {

  const {chapters} = await params; 



  return (
    <div>

      this chapter name is :- {chapters}
      
    </div>
  )
}

export default page
