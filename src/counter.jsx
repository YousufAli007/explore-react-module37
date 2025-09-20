import { useState } from "react"

export default function Counter(){
  const [count, setCount] = useState(0);

  const handelAdd =()=>{
      count>0 &&  setCount(count -1)}

//   const handelAdd = () => {
//   count > 0 && setCount(count - 1);
// }
 
  const countStyle ={
    color:'#26C6DA',
    border:'2px solid tomato',
    borderRadius:'10px'
  }
  return(
    <div style={countStyle}>
      <h2>Count {count}</h2>
      <button style={{marginRight:'5px'}} onClick={()=> setCount(count +1)}>Add</button>
      <button onClick={handelAdd}> Remove</button>
    </div>
  )
}