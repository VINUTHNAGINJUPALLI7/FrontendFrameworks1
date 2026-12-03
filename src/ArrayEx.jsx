import React from 'react';
const ArrayEx = () => {
    const arr1=[10,20,30,40,50]
    const student={id:12,name:"joshi",age:19}
    console.log(arr1)
    console.log("Array elements using for-of: ")
    for(let x  of arr1)
    {
        
        console.log(x)
    }
    console.log("Array elements using for-in: ")
    for(let x in arr1)
    {
        console.log(arr1[x])
    }
  return (

    <div>
      <h2>Array elements</h2>
      {arr1}
      <ul style={{listStyleType:"none"}}>
        {arr1.map(x => (
          <li> {x} </li>
        ))}
      </ul>
    </div>
  )
}

export default ArrayEx