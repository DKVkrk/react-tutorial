import React,{useState,useEffect} from "react";
function useeffectprops(props){
    useEffect(()=>{
        console.log("useeffect with props",props);
    })
    return(
        <div>
            <h4>Useefrrct with props</h4>;
            <h5>Count:{props.data}</h5>
        </div>
    )
}
export default useeffectprops