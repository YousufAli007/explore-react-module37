import { useState } from "react"

export default function Run(){
  const [runs, setRuns]=useState(0);
  const [sixes, setSixes]=useState(0)
  const [fours, setFours] =useState(0)
  
  const single =()=>{
    const allRun =runs +1;
    setRuns(allRun)
  }
  const six =()=>{
    const allSix=sixes +1;
    setSixes(allSix)
    const six = runs +6;
    setRuns(six)
  }
  const allStyle={
     border:'2px solid green',
     margin:'5px',
     borderRadius:'10px'
  }
  return(
    <div style={allStyle}>
      <h2>Tamim</h2>
      <p>totl six:{sixes}</p>
      <p>totl four:{fours}</p>
      <h3>Soure: {runs}</h3>
      <button  onClick={single}>single</button>
      <button onClick={()=>{
        setRuns(runs +4);
        const allFour =fours +1;
        setFours(allFour)
      }} style={{margin:'10px'}}>four</button>
      <button onClick={six}>six</button>
    </div>
  )
}