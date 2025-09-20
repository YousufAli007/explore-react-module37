 import './App.css'
 import Counter from './counter'
 import Run from './run'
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
  return (
    <>
      <h3>Vite + React</h3>
      <Run></Run>
      <Counter></Counter>

      {/* <button onClick={ handalerClick()}>click me</button> */}
       
       <button onClick={handalerAdd}>click me1</button>
      <button onClick={function handalerAdd2(){alert('hello aleart2')}}>click 2</button>
      <button onClick={handalerAdd3}>click 3</button>
      <button onClick={()=>alert('hello aleart 4')}>click 4</button>
      <button onClick={()=> handalerAdd5(7)} >click 5</button>
    </>
  )
}

export default App
