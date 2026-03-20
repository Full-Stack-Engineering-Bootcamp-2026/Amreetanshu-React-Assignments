import './App.css';
import AnimalShow from "./AnimalShow";
import {useState} from 'react';

function getRandom(){

    const animal=['bird','cow','horse','dog','gator','cat'];

    return animal[Math.floor(Math.random()*animal.length)];


}

// console.log(getRandom());

// function App() {

//     const[count,setCount]=useState(0);

//     const handleClick =()=>{

//         setCount(count+1);
//         // console.log("button Was Clicked")

//     };// Event handler or a call back func

//     // const obj1={
//     //     name:'cow',
//     //     type:'Animal',
//     //     life:25
//     // };

//     // return(
//     //     <div>
//     //         <div>
//     //             <button onClick={handleClick}>Add Animals</button> 
//     //         </div>
//     //         <div>
//     //             <button onClick={()=>console.log("button 2 ")}>Second Button</button>
//     //         </div>
//     //         <div>
//     //             <h1> This is the App</h1>
//     //         </div>
//     //         <div>
//     //             <AnimalShow user={obj1}/>
                
//     //         </div>
//     //     </div>
//     // );


//     //dont change the count if you want to change change it by setCount only
//     return(

//         <div>
//             <button onClick={handleClick}>clickMe</button>
//             <h1> the count is {count}</h1>
//         </div>
        
//     );
    
// }

function App() {
    
    const[animals,setAnimals]=useState([]);

    
    const clickHandle =()=>{
        setAnimals([...animals,getRandom()]);
    }

    const renderAnimals = animals.map((animal,index)=>{

        return <AnimalShow type={animal} key={index}/>;
    });

    return(
        <div className='app'>
            <button onClick ={clickHandle}>click</button>
            <div className='animal-list'>{renderAnimals}</div>
        </div>
    );
}

export default App;