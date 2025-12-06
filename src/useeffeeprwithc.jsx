import React,{useEffect,useState} from "react"
function useeffeeprwithc(props){
    const[count,setCount]=useState(0);
    const[age,setAge]=useState(12);
     useEffect(()=>{
        console.log("vjd");
     },[count])
         useEffect(()=>{
        console.log("useefect hook"+age);
     },[age])
    return(
        <>
            <h4>Useeffectprops with condition</h4>
            <h4>Count:{count}</h4>
            <h5>Age:{age}</h5>
            <button onClick={()=> setCount(count+1)}>Count</button>
            <button onClick={()=>setAge(age+1)}></button>
        </>
    )
}
export default useeffeeprwithc;
