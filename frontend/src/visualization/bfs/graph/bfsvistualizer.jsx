
 import React from 'react'
import bfs from '../../../algorithms/bfs'

/* For edge (SVG)  */

function Edge({x1, y1 , x2 , y2})
{
    return (
            <line 
        x1 = {x1} 
        y1 = {y1}
        x2 = {x2}
        y2 = {y2}
        stroke='black'
        strokeWidth= "2"
        />

    )

}

function Node({value})
{
    return (
        <div 
        style = {{
            position : "absolute" , 
            left: lef,
            top: up 

        }}
        className = "w-14 h-14 rounded-full border-2 flex items-center justify-center font-bold bg-blue-500">
                {value}
        </div>
    );
    
}




function Bfsvistualizer() {
    const vertices = [
        {id : "A" , x : 50 , y :30},
        {id : "B" , x : 150 , y :110},
        { id: "C", x: 250, y: 30 },
        { id: "D", x: 350, y: 110 },
        { id: "E", x: 450, y: 30 },
        { id: "F", x: 550, y: 110 }

    ]
    const edges = [
        ["A" , "B"],
        ["A" , "C"],
         ["B", "D"],
        ["C", "F"],
        ["B", "E"]

    ]
  return (
    <>
        <div className = "relative w-[650px] h-[250px]">
        {/*TO DO : vistualize the graph traversal and dynamically handling the vertex and edges  */}
        </div>
    </>
  )
}

export default Bfsvistualizer
