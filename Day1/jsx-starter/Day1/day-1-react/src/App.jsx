
import React from "react";
import ReactDOM from "react-dom/client";

const el = document.getElementById('root');
const root = ReactDOM.createRoot(el);

function App(){
    
    const name ='amreet'
    
return (<h1>my name is {name} and time is {new Date().toLocaleTimeString()}</h1>);


 }

root.render(<App />)
