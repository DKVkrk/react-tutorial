import react,{useEffect,useState} from "react";
function useeffect(){
    const[data,setData]=useState(0);
    useEffect(()=>{
        console.log("useffect called");
    })



    return(
        <div>
            <h1>Useffrct in js</h1>
            <h3>Count:{data}</h3>
            <button onClick={()=>setData(1)}>Counter</button>

        </div>
    )
}
export default useeffect;