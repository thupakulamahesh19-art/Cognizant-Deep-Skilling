import React from 'react';

const players = [
  { name: 'Virat Kohli', score: 90 },
  { name: 'Rohit Sharma', score: 80 },
  { name: 'Shikhar Dhawan', score: 67 },
  { name: 'Rishabh Pant', score: 65 },
  { name: 'KL Rahul', score: 75 },
  { name: 'Hardik Pandya', score: 55 },
  { name: 'Ravindra Jadeja', score: 85 },
  { name: 'R Ashwin', score: 60 },
  { name: 'Jasprit Bumrah', score: 45 },
  { name: 'Mohammed Shami', score: 70 },
  { name: 'Bhuvneshwar Kumar', score: 50 }
];

function ListofPlayers() {

  const lowScorePlayers = players.filter(
    player => player.score < 70
  );

  return (
    <div>
      <h1>List of Players</h1>

      {players.map((player, index) => (
        <p key={index}>
          Mr. {player.name} <span>{player.score}</span>
        </p>
      ))}

      <hr />

      <h1>List of Players having Scores Less than 70</h1>

      {lowScorePlayers.map((player, index) => (
        <p key={index}>
          Mr. {player.name} <span>{player.score}</span>
        </p>
      ))}
    </div>
  );
}

export default ListofPlayers;