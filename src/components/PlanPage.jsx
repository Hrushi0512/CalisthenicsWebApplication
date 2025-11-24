import React from 'react';

const WorkoutPlanPage = ({ workoutPlan }) => {
  return (
    <div className="workout-plan-page">
      <h2>Generated Workout Plan</h2>
      {workoutPlan.map((exercise, index) => (
        <div key={index} className="exercise">
          <h3>{exercise.title}</h3>
          {exercise.description && <p>{exercise.description}</p>}
          {exercise.image && <img src={exercise.image} alt={exercise.title} />}
        </div>
      ))}
    </div>
  );
};

export default WorkoutPlanPage;
