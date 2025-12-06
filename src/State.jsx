import { useState } from "react";
import React from "react";
function State(){
       const[count,setCount]=useState(0);
    function cnt(){
     
        setCount(count+1)
    }
    return(

    
        <div>
            <h3>Devesh</h3>
            <p>Count:{count}</p>
            <button onClick={cnt}>Count</button>
            
        </div>
        
     )    

}
export default State;