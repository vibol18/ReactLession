import { useState } from 'react'
import './App.css'
function App() {
  const [count, setCount] = useState(0)
  function decrease(){
    if(count>0){
      setCount(count -1);
    }
  }
  function increase(){
    setCount(count+1);
  }
  return (
    <>
    <h1>Hello world</h1>
    <div className="flex items-center gap-2">
    <button onClick={increase} className="p-1 px-5 font-bold bg-red-500 rounded-md ml-3">+</button>
      <div className="text-2xl">{count}</div>
    <button onClick={decrease} className="p-1 px-5 font-bold bg-amber-600 border-1 rounded-md">-</button>
    </div>
    </>
  )
}
export default App
