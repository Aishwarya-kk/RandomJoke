import { useState } from "react";

function Api(){
let[joke,setJoke]=useState([]);
let[jo,setJo]=useState([]);
    let URL="https://official-joke-api.appspot.com/jokes/random";

let getjoke=async()=>{
    let response=await fetch(URL);
    let json=await response.json();
    console.log(json);
    setJoke({setup:json.setup});
    setJo({punch:json.punchline});
}
    return(
        <>
        <h1>Get A Random Joke</h1>
         <h3>setup:{joke.setup}</h3>
            <h5>punchline:{jo.punch}</h5>
       
    
        <button onClick={getjoke}>Random joke</button>
        </>
    )
}
export default Api;