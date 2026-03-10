import { Card } from "react-bootstrap";

const Player =({el})=>{
     return (
      <div className="player-card" >
         <Card style={{ width: '18rem' } }>
      <Card.Img variant="top" src={el.image} />
      <Card.Body>
        <Card.Title>{el.name}</Card.Title>
        <Card.Text>
            team : {el.team}
            <br/>
            nationality : {el.nationality}
            <br/>
            age : {el.age}
            <br/>
            jerseyNumber : {el.jerseyNumber}
        </Card.Text>
        
      </Card.Body>
    </Card>
    </div>
  );
    
}
export default Player
   