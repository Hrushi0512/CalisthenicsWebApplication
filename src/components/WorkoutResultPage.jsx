import React from 'react';
import { useLocation } from 'react-router-dom';
import './result.css'; 

const WorkoutResultPage = () => {
  const location = useLocation();
  const workoutPlan = location.state?.workoutPlan || [];

  return (
    <div className="workout-plan">
      <h2>Generated Workout Plan</h2>
      {workoutPlan.map((exercise, index) => (
        <div key={index} className="exercise">
          <h4>{exercise.title}</h4>
          <p>{exercise.description}</p>
          {exercise.image && <img src={exercise.image} alt={exercise.title} />}
        </div>
      ))}
    </div>
  );
};

export default WorkoutResultPage;
