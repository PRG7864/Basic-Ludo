import {useState} from "react";
export default function LudoBoard(){
    let [moves, setmoves] = useState({blue:0, yellow:0, green:0, red:0});
    return(
        <div>
            <p>Game Begins!</p>
            <div>
                <p>
                    Ludo Board Componant
                </p>
                <p>Blue Moves = {moves.blue}</p>
                <button style={{backgroundColor:"blue"}} >+1</button>
                <p>Yellow Moves = {moves.yellow}</p>
                <button style={{backgroundColor:"yellow"}}>+1</button>
                <p>Green Moves = {moves.green}</p>
                <button style={{backgroundColor:"green"}}>+1</button>
                <p>Red Moves = {moves.red}</p>
                <button style={{backgroundColor:"red"}}>+1</button>
            </div>
        </div>
    )
}