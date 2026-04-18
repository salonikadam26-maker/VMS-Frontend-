 import {useState} from "react";
 const Item=()=>{
 const [items,setitems]=useState([]);

    const addItem=()=>{

        setitems([...items , "New Item"]);
        
    };

    return (
        <div>

        <button onClick={addItem}>Add</button>
        {items.map((item,index)=>(
            <p key={index}>{item}</p>
        ))}
        </div>
    )
 }
    export default Item;