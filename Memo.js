import React from 'react'
import { useState, memo } from 'react'

// we are write memo before arrow functon parameter, so the sum function does not re-render 
// const sum = memo(num1,num2) => {function code}              Like This 

const Cache = {
}

function Memo() {
    const [num1,setNum1] = useState(0)
    const [num2,setNum2] = useState(0)
    const [result,setResult] = useState(0)

    const handleSum = (a,b) =>{
        const key = `${a}_${b}`
        if(key in Cache){
            console.log("القيمة موجودة و مخزنة وقيمتها: ", Cache[key])
            return Cache[key]
        }
        const total = a+b
        console.log("تم حساب القيمة وتساوي: ", total)
        Cache[key] = total
        return total
    }
  return (
    <div>
      <input onChange = {(e)=>setNum1(Number(e.target.value))} placeholder='num 1'/>
      <input onChange = {(e)=>setNum2(Number(e.target.value))} placeholder='num 2'/>
      <button onClick={()=>setResult(handleSum(num1,num2))}>Result</button>
      <p>Result: {result}</p>
    </div>
  )
}

export default Memo
