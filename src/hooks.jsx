import React, {useState} from 'react';
function hooks(){
    const[state,setState]=useState("jhfj");
    function changename(){
            setState("devesh");
        }
        
  console.log('rendering');
       
    return(
         
        
        
        <>
            <h2>hooks in js</h2>
            <h3>Hello,name:{state}</h3>
            <button onClick={changename}>change</button>

        </>
        
    )
}
export default hooks;