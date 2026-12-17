import { useState } from "react";

function OnClick() {
    const [openCart,setOpenCart] = useState(true)
  return (
    <div>
        <button onClick={()=>setOpenCart(!openCart)}>Click Change</button>
        {openCart ?
         (<h1 style={{
            backgroundColor:"blue",
            width:700,
            height:300
        }}>Hello Bong</h1>)
        :
        (
        <h1 style={{
            backgroundColor:"pink",
            width:700,
            height:300
         }}>HEllo BOld</h1>
         )}
    </div>
  )
}

export default OnClick