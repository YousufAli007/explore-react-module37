 import { Suspense } from 'react'
import './App.css'
import Users from './components/users/Users'
 import Counter from './counter'
 import Run from './run'
import Frinds from './components/frinds/Frinds'
 const jsonHolder =fetch('https://jsonplaceholder.typicode.com/users')
.then(res => res.json())

const fetchFrinds= async()=>{
  const res =await fetch('https://jsonplaceholder.typicode.com/users')
  return res.json()
}

function App() {
 function handalerAdd(){
  alert('hello aleart')
 }
 const handalerAdd3=()=>{
  alert('hello aleart3')
 }
 const handalerAdd5 =(num)=>{
  const newNum=num +10;
  alert(newNum)
 }

 const frindPlace =fetchFrinds()


  return (
    <>
    <Suspense fallback={<h3>the finds is loding</h3>}>
      <Frinds frindPlace={frindPlace}></Frinds>
    </Suspense>

      <h3>Vite + React</h3>
      {/* <Suspense fallback={<p>lodding now....</p>}>
      <Users jsonHolder={jsonHolder}></Users>
      </Suspense> */}

      {/* <Run></Run>
      <Counter></Counter> */}

      {/* <button onClick={ handalerClick()}>click me</button> */}
       
       {/* <button onClick={handalerAdd}>click me1</button>
      <button onClick={function handalerAdd2(){alert('hello aleart2')}}>click 2</button>
      <button onClick={handalerAdd3}>click 3</button>
      <button onClick={()=>alert('hello aleart 4')}>click 4</button>
      <button onClick={()=> handalerAdd5(7)} >click 5</button> */}
    </>
  )
}

export default App
