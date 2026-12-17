import { useState } from "react";

function DynamicStyle() {
    const [isDark,setIsdark] = useState(true)
  return (
    
    <div style={{
        background:isDark ? "white" : "black",
    }}>
    <button onClick={()=>setIsdark(!isDark)}>Is Dark</button>
    </div>
  )
}

export default DynamicStyle