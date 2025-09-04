import React, { useState } from 'react'
import ReceiveData from './ReceiveData'

const SendData = () => {
    const [border,setBorder]=useState("2px solid red")
    const [fontSize,setFontSize]=useState("40px")
    const [backgrondclr,setBackgroudclr]=useState("red")
    const [colr,setColr]=useState("green")
    const [data,setData]=useState("")

  return (
    <div>
        <input type="text" onChange={(e)=>setData(e.target.value)} />
      <ReceiveData bordr={border} sizefont={fontSize} dataofinput={data} clr={colr} bgclr={backgrondclr}/>
    </div>
  )
}

export default SendData
