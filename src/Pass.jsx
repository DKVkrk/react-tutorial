import React,{useState} from "react"
function Pass(props){
    return(
        <div>
        <h2>Pass Function as props</h2>
        <button onClick={props.data}>Get Your data</button>
        </div>
    )

}
export default Pass;