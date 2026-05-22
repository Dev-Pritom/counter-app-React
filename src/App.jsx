//import './App.css'
import { useState } from "react";
function App() {
  const [counter, setcounter] = useState(15)   //count=variable , setcount=method/function
const addValue=()=>{
  setcounter(counter+1)
  setcounter((prevCounter)=>prevCounter+1)
  setcounter((prevCounter)=>prevCounter+1)
  setcounter((prevCounter)=>prevCounter+1)
}
const removeValue=()=>{
  setcounter(counter-1)
}
  return (
    <>
    <h1>React course with me {counter}</h1>
    <h2>Couter Value:{counter}</h2>
    <button onClick={addValue}>Add Value</button> {" "}
    <button onClick={removeValue}>Remove Value</button>
    <p>footer:{counter}</p>
    </>
  )
}

export default App
