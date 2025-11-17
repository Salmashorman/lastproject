import img1 from './assets/profile.png'

const Cards = ({name="guest",age=18,isenrolled}) => {
  return (
    <div className='card'>
      <img src={img1} alt="" />
      
    <p>name: {name}</p>
    <p>age :{age} </p>
    <p>enrolled: {isenrolled ?'yes': 'no'} </p>
 
    </div>
  )
}

export default Cards

