import React from 'react'
  const fruits = ['apple', 'orange', 'kiwi', 'lemon']
   
const List = () => {
   fruits.sort()
    const myf = fruits.map((f,i) => <li key={i}>{f}</li>)
  return (
    <div>
       <ul>
        {myf}
       </ul>
    </div>
  )
}

export default List
