import React,{useState} from "react"


function Inputval(){
    const[data,setdata]=useState(null);
    function get(val){
        
        setdata(val.target.value)
    }

 

    return(
        <div>
            <h2>{data}</h2>
            <input type="text" onChange={get}></input>
        </div>

    )
}
export default Inputval;