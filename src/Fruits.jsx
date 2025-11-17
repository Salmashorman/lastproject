import React from 'react'

const Fruits = (props) => {

  const flist = props.f.filter((x) => x.name.includes("a"))
  const newlist = flist.map((f) =>
   <div>
    <div key={f.id} className='card'>
      <p>{f.name}</p>
      <p>{f.calories}</p>
    </div>
    </div> 
  )

  return (
    <div  className='cards'>
      
        {newlist}
      
    </div>
  )
}

export default Fruits
