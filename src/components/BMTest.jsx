import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './BMTest.css';

const BMTest = () => {
  const navigate = useNavigate(); 
  const [weight, setWeight] = useState(0);
  const [height, setHeight] = useState(0);
  const [pushUps, setPushUps] = useState(0);
  const [pullUps, setPullUps] = useState(0);
  const [squats, setSquats] = useState(0);
  const [errorMessage, setErrorMessage] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();

    if (weight < 30 || weight > 200 || height < 100 || height > 250) {
      setErrorMessage('Please enter valid weight (30-200 kg) and height (100-250 cm).');
      return;
    }

    if (pushUps > 100 || pullUps > 30 || squats > 100) {
      setErrorMessage('Please enter valid push-ups (1-100), pull-ups (1-30), and squats (1-100).');
      return;
    }

    if (weight === 0 || height === 0) {
      setErrorMessage('Please enter the required data.');
      return;
    }

    const bmi = weight / ((height / 100) ** 2);
    const generatedWorkoutPlan = generateWorkoutPlan(bmi, pushUps, pullUps, squats);

    // Navigate to '/workoutResult' route with workoutPlan data
    navigate('/workoutResult', { state: { workoutPlan: generatedWorkoutPlan } });
  };

  const generateWorkoutPlan = (bmi, pushUps, pullUps, squats) => {
    let workoutPlan = [];
  
    if (bmi < 18.5) {
      workoutPlan.push(
        {
          title: 'Underweight',
          description: 'Your BMI indicates that you are underweight. Focus on strength and muscle building exercises.',
          image: 'https://i.pinimg.com/originals/57/ec/40/57ec40aa78966077f6db0132ab1a2b26.gif'
        },
        {
          title: 'Bulk Up!',
          description: 'Intake more proper food while constantly building your muscle mass.',
          image: 'https://i.pinimg.com/originals/d2/42/22/d242228e9ad2fa6abd187fc55c192248.gif'
        }
      );
    }
    else if (bmi >= 18.5 && bmi < 25) {
      workoutPlan.push({
        title: 'Normal Weight',
        description: 'Your BMI indicates that you are in the normal weight range. Maintain your fitness level with a balanced workout routine.',
        image: 'https://cdn.dribbble.com/users/3578417/screenshots/15731460/media/28c6fca1f22751963facec7ff1561c28.gif'
      },
      {
        title: 'Keep on Going!',
        description: 'Maintain your fitness with proper diet and food control.',
        image: 'https://i.pinimg.com/originals/a7/78/19/a778193d04758b169fca966fe0655645.gif'
      });
    } else {
      workoutPlan.push({
        title: 'Overweight',
        description: 'Your BMI indicates that you are overweight. Focus on cardio exercises to burn calories and reduce body fat.',
        image: 'https://cdn.dribbble.com/users/207059/screenshots/1820812/fatboywalkingdribbble2.gif'
      },
      {
        title: 'Focus on Cardio',
        description: 'Focus on burning fat while building muscle at the same time.',
        image: 'https://gifdb.com/images/high/skipping-240-x-240-gif-2rubieek69401sde.gif'
      });
    }
  
    let pullUpLevel = '';
    let pushUpLevel = '';
    let squatLevel = '';

    if (pullUps <= 5) {
      pullUpLevel = 'Beginner';
    } else if (pullUps <= 10) {
      pullUpLevel = 'Intermediate';
    } else {
      pullUpLevel = 'Advanced';
    }

    if (pushUps <= 10) {
      pushUpLevel = 'Beginner';
    } else if (pushUps <= 25) {
      pushUpLevel = 'Intermediate';
    } else {
      pushUpLevel = 'Advanced';
    }

    if (squats <= 20) {
      squatLevel = 'Beginner';
    } else if (squats <= 50) {
      squatLevel = 'Intermediate';
    } else {
      squatLevel = 'Advanced';
    }

    const overallLevel = [pullUpLevel, pushUpLevel, squatLevel].includes('Beginner')
      ? 'Beginner'
      : [pullUpLevel, pushUpLevel, squatLevel].includes('Intermediate')
      ? 'Intermediate'
      : 'Advanced';

    if (overallLevel === 'Beginner') {
      workoutPlan.push(
        { title: 'Beginner:' },
        { title: 'Pull-Ups', description: '3 sets of 5 reps (assisted or negative pull-ups)', image: 'https://www.inspireusafoundation.org/wp-content/uploads/2022/10/pull-up.gif' },
        { title: 'Push-Ups', description: '3 sets of 5 reps (until failure)', image: 'https://www.kettlebellkings.com/cdn/shop/articles/weighted-push-up.gif?v=1701426793' },
        { title: 'Inverted Rows', description: '3 sets of 8 reps', image: 'https://www.inspireusafoundation.org/wp-content/uploads/2022/03/inverted-row.gif' },
        { title: 'Chin-Ups', description: '3 sets of 5 reps (assisted or negative chin-ups)', image: 'https://www.inspireusafoundation.org/wp-content/uploads/2022/09/chin-ups.gif' },
        { title: 'Pull-Up Hold', description: '3 sets of 10-second holds (until failure)', image: 'https://static.strengthlevel.com/images/exercises/pull-ups/pull-ups-800.jpg' },
        { title: 'Close Grip Push-Ups', description: '3 sets of 8 reps', image: 'https://newlife.com.cy/wp-content/uploads/2019/11/02591301-Close-Grip-Push-up_Upper-Arms_360.gif' },
        { title: 'Dips', description: '3 sets of 6 reps (until failure)', image: 'https://fitnessprogramer.com/wp-content/uploads/2021/02/Triceps-Dips.gif' },
        { title: 'Wide Arm Push-Ups', description: '3 sets of 8 reps', image: 'https://www.inspireusafoundation.org/wp-content/uploads/2022/11/wide-arm-push-ups.gif' },
        { title: 'Squats', description: '3 sets of 10 reps', image: 'https://www.inspireusafoundation.org/wp-content/uploads/2021/06/bodyweight-squat-2.gif' }
      );
    } else if (overallLevel === 'Intermediate') {
      workoutPlan.push(
        { title: 'Intermediate:' },
        { title: 'Pull-Ups', description: '3 sets of 8 reps', image: 'https://www.inspireusafoundation.org/wp-content/uploads/2022/10/pull-up.gif' },
        { title: 'Push-Ups', description: '3 sets of 15 reps (until failure)', image: 'https://www.kettlebellkings.com/cdn/shop/articles/weighted-push-up.gif?v=1701426793' },
        { title: 'Inverted Rows', description: '3 sets of 12 reps', image: 'https://www.inspireusafoundation.org/wp-content/uploads/2022/03/inverted-row.gif' },
        { title: 'Chin-Ups', description: '3 sets of 8 reps (until failure)', image: 'https://www.inspireusafoundation.org/wp-content/uploads/2022/09/chin-ups.gif' },
        { title: 'Pull-Up Hold', description: '3 sets of 20-second holds', image: 'https://static.strengthlevel.com/images/exercises/pull-ups/pull-ups-800.jpg' },
        { title: 'Close Grip Push-Ups', description: '3 sets of 12 reps', image: 'https://newlife.com.cy/wp-content/uploads/2019/11/02591301-Close-Grip-Push-up_Upper-Arms_360.gif' },
        { title: 'Dips', description: '3 sets of 10 reps (until failure)', image: 'https://fitnessprogramer.com/wp-content/uploads/2021/02/Triceps-Dips.gif' },
        { title: 'Wide Arm Push-Ups', description: '3 sets of 12 reps', image: 'https://www.inspireusafoundation.org/wp-content/uploads/2022/11/wide-arm-push-ups.gif' },
        { title: 'Squats', description: '3 sets of 20 reps', image: 'https://www.inspireusafoundation.org/wp-content/uploads/2021/06/bodyweight-squat-2.gif' }
      );
    } else {
      workoutPlan.push(
        { title: 'Advanced:' },
        { title: 'Pull-Ups', description: '4 sets of 12 reps', image: 'https://www.inspireusafoundation.org/wp-content/uploads/2022/10/pull-up.gif' },
        { title: 'Push-Ups', description: '4 sets of 20 reps (until failure)', image: 'https://www.kettlebellkings.com/cdn/shop/articles/weighted-push-up.gif?v=1701426793' },
        { title: 'Inverted Rows', description: '4 sets of 15 reps', image: 'https://www.inspireusafoundation.org/wp-content/uploads/2022/03/inverted-row.gif' },
        { title: 'Chin-Ups', description: '4 sets of 12 reps (until failure)', image: 'https://www.inspireusafoundation.org/wp-content/uploads/2022/09/chin-ups.gif' },
        { title: 'Pull-Up Hold', description: '4 sets of 30-second holds', image: 'https://static.strengthlevel.com/images/exercises/pull-ups/pull-ups-800.jpg' },
        { title: 'Close Grip Push-Ups', description: '4 sets of 15 reps', image: 'https://newlife.com.cy/wp-content/uploads/2019/11/02591301-Close-Grip-Push-up_Upper-Arms_360.gif' },
        { title: 'Dips', description: '4 sets of 12 reps (until failure)', image: 'https://fitnessprogramer.com/wp-content/uploads/2021/02/Triceps-Dips.gif' },
        { title: 'Wide Arm Push-Ups', description: '4 sets of 15 reps', image: 'https://www.inspireusafoundation.org/wp-content/uploads/2022/11/wide-arm-push-ups.gif' },
        { title: 'Squats', description: '4 sets of 30 reps', image: 'https://www.inspireusafoundation.org/wp-content/uploads/2021/06/bodyweight-squat-2.gif' }
      );
    }
  
    return workoutPlan;
  };
  
  return (
    <div className="bm-test-container">
      <div>
        <h2>Human Benchmark Test</h2>
        <form onSubmit={handleSubmit}>
          <label htmlFor="weight">Weight (kg):</label>
          <input type="number" id="weight" value={weight} onChange={(e) => setWeight(parseInt(e.target.value))} min="30" max="200" required />
          {weight === 0 && <p>Please enter your weight</p>}

          <label htmlFor="height">Height (cm):</label>
          <input type="number" id="height" value={height} onChange={(e) => setHeight(parseInt(e.target.value))} min="100" max="250" required />
          {height === 0 && <p>Please enter height</p>}

          <label htmlFor="pushUps">Push-Ups:</label>
          <input type="number" id="pushUps" value={pushUps} onChange={(e) => setPushUps(parseInt(e.target.value))} min="1" max="100" required />
          {pushUps === 0 && <p>Please enter your doable pushups</p>}

          <label htmlFor="pullUps">Pull-Ups:</label>
          <input type="number" id="pullUps" value={pullUps} onChange={(e) => setPullUps(parseInt(e.target.value))} min="1" max="30" required />
          {pullUps === 0 && <p>Please enter your doable pullups</p>}

          <label htmlFor="squats">Squats:</label>
          <input type="number" id="squats" value={squats} onChange={(e) => setSquats(parseInt(e.target.value))} min="1" max="100" required />
          {squats === 0 && <p>Please enter your doable squats</p>}

          <button type="submit">Submit</button>
        </form>
        {errorMessage && <p className="error-message">{errorMessage}</p>}
      </div>
    </div>
  );
};

export default BMTest;
