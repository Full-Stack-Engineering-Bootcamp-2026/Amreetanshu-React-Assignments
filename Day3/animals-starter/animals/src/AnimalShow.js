import './AnimalShow.css';
import { useState } from 'react';   
import bird from './svg/bird.svg';
import cat from './svg/cat.svg';
import cow from './svg/cow.svg';
import dog from './svg/dog.svg';
import gator from './svg/gator.svg';
import horse from './svg/horse.svg';
import heart from './svg/heart.svg';




const svgMap={
    bird,
    cat,
    cow,
    dog,
    gator,
    horse

};




function AnimalShow({type}) {

    const[click,setClick]=useState(0);

const handle =()=>{

    setClick(click+1);

};

   return(
    
    <div className='animal-show'>
        <h2>{type}</h2>

        <div onClick={handle}>
            <img  className='animal' alt ='animals' src={svgMap[type]}/>
            <img alt ='heart'
             src={heart}
             style={{width:10+10*click +'px'}}
             className='Heart'
             />
        </div>
        
    </div>
   );
    
}

export default AnimalShow;