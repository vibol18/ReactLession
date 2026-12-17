import { useState } from "react";

function Onchange() {
    const [text,setText] = useState('')
    const handleChange =(e)=>{
        setText(e.target.value)
    }
  return (
    <div>
        <input type="text" onChange={handleChange} value={text}/>
        <p>{text}</p>
    </div>
  )
}

export default Onchange