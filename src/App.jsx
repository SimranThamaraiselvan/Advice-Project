import React,{useEffect, useState} from 'react'

const App = () => {
  const[advice,setAdvice] = useState("Please click the button to get advice");
  const[count,setCount] = useState(0)
  
  async function getAdvice(){
  // alert("Hi")
   const res = await fetch("https://api.adviceslip.com/advice"); 
   const data = await res.json();
   setAdvice(data.slip.advice);
   setCount((prev)=>prev+1);

}
  
useEffect(()=>{
  getAdvice();
},[])


  return (
    <div>
      <h3>{advice}</h3>
      <button onClick={getAdvice}>Get Advice</button>
      {/* <Counter /> */}
      <p>You have read <b>{count}</b> piece of advice</p>
    </div>
  )
}

export default App


// // function Counter(props){
// return(
// //   <p>You have read <b>{props.count}</b> piece of advice</p>
// );
// // }