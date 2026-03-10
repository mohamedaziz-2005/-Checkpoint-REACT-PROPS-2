import players from "../players"
import Player from "./Player"


const PlayersList =()=>{
    return (
        <div className="players-container">
            {
                players.map((el,i,t)=> <Player key={i} el={el}/> )
            }
            
        </div>
    )
}
export default PlayersList 