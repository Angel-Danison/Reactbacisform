import { useState } from 'react'
import './App.css'

function App() {
  const initailstate={
    name : "",
    passward : "",
    email : ""
  }
const [data,setdata]= useState(initailstate)
function handlechange(e){
  setdata({...data,[e.target.name]:e.target.value})
}
function handleSubmit(e){
  e.preventDefault();
  console.log(data)
}
const{name,email,passward} = data
  return (
    <>
      <form onSubmit={handleSubmit}>
        <h4>Login form</h4>
        <input type="text" placeholder="Enter your username" name='name' value = {name} onChange={(e)=>handlechange(e)}/><br></br>
        <input type="text" placeholder=" Enter your passward" name='passward' value = {passward} onChange={(e)=>handlechange(e)}/><br></br>
        <input type="text" placeholder="Enter your email" name='email' value = {email} onChange={(e)=>handlechange(e)}/><br></br>
       <input type="submit"/>
      </form>
    </>
  )
}

export default App
