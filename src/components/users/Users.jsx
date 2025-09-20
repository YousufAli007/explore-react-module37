import { use } from "react"
import User from "./User";
import js from "@eslint/js";

 

export default function Users({jsonHolder}){
  const jsonMessage= use(jsonHolder)
  // console.log(jsonMessage)
  return(
    <div>
       {
        jsonMessage.map(single=> <User key={single.id} go={single}></User>)
       }
    </div>
  )
}