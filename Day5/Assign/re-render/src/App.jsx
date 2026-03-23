
import { useState } from "react";


function App() {

    //const [color,setColor]=useState(['green','blue','orange'])

    const colors = ['green','red','blue','black','purple']

    const displayThem = colors.map((color,index)=>{
        return <li key={index} style={{backgroundColor:color , color:"white"}}>
             {color}
        </li>
    });


    return(
        <div>
            <h2>Color List </h2>
            <div>
                <ul style={{backgroundColor :displayThem}}>{displayThem}</ul>
            </div>
        </div>
    );
    
}

export default App;