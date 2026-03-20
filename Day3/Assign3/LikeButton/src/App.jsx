
import { useState } from "react";

function App() {

    const [change , setChange]=useState(0)

    const handle=()=>{
        setChange(change+1);
    };
    const handle2=()=>{

        if(change>0){
            setChange(change-1);
        }
        
    };

    return(
        <div>

            <button onClick={handle}>Update</button>

           <h1>Number of Clicks  {change}</h1>

            <button onClick={handle2}>Decrement</button>
            <button onClick={()=>setChange(change-change)}>reset</button>
        </div>

    );
    
}

export default App;