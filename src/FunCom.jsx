import React from "react";

export function FunCom() {
    const hello = () => {
        alert("Hello Devesh here");
    };
    
    return (
        <div className="de">
            <h1>my name is Devesh</h1>
            <button onClick={hello}>Click Me</button>
        </div>
    );
}
