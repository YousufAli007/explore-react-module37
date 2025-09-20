import { use } from "react"

export default function Frinds({frindPlace}){
  const frindUsers =use(frindPlace)
  console.log(frindUsers)
  return(
    <div>
      <h1>hello frind</h1>
    </div>
  )
}