import React from 'react'
import ProductList from './ProductList'

const Student = () => {
    const student ={
        id:1234,
        name:"vinni",
        age:18
    }
    console.log(student)
    const product=[
        {pid:5464,pname:"Apples",price:654},
        {pid:1484,pname:"Mango",price:451},
        {pid:75524,pname:"Orange",price:558}
    ]
  return (
    <div>


    <h3>1st student details</h3>
    Student id:{student.id}<br/>
    Student Name:{student.name}<br/>
    Student Age:{student.age}
    <h3>List of Products</h3>
    <ProductList productData={product}/>

    


    </div>
  )

}

export default Student