import React from 'react'

const ReceiveData = (props) => {
    const {bordr,sizefont,dataofinput,clr,bgclr}=props;
  return (
    <div>
        <div style={{fontSize:sizefont}}>Input Manger</div>
      <input type="text" style={{border:bordr}} />
      <h3 style={{color:clr}}>{dataofinput}</h3>
      <div style={{backgroundColor:bgclr}}>Bilal Ansar</div>

    </div>
  )
}

export default ReceiveData
