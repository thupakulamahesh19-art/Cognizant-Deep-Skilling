import React from 'react';
import '../Stylesheets/mystyle.css';

const CalculateScore = ({ Name, School, Total, Goal }) => {
  const average = Total / Goal;

  return (
    <div className="score-card">
      <h1>Student Details:</h1>
      <div className="details">
        <p><b>Name:</b> {Name}</p>
        <p><b>School:</b> {School}</p>
        <p><b>Total:</b> {Total}</p>
        <p><b>Score:</b> {average}</p>
      </div>
    </div>
  );
};

export default CalculateScore;