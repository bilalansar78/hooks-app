import React, { useRef } from 'react'

const LearnReef = () => {

const store=useRef();
const addtocart=useRef();

function addproduct(){
    addtocart.current=addtocart.current+1;
}

function accessInput(){
    store.current.focus();
}
  return (
    <div>

<input type="text" ref={store} />
      <button onClick={accessInput}>Click Me To Focus To INput</button>
    </div>
  )
}

export default LearnReef
