import React from 'react';
import './Guide.css';

const Guide = () => {
  return (
    <div className="guide-container">
      <div className="guide-item">
        <h2 className="guide-title">What is the best routine for the workouts?</h2>
        <p className="guide-content">The best routine for the gym is one that is flexible with your schedule and you actually enjoy. These two factors will contribute greatly to your ability to be consistent with your workouts. Consistency with your workouts and progressing as you perform them is what will lead to results.
        That being said, there are plenty of great workout program styles one can do to build muscle, lose fat, or build strength. The body composition goals (building muscle and losing fat) will be accomplished through similar style workouts combined with differing nutritional principles, while those looking for strength gains may need to focus on programs that are centered on the idea of specificity.</p>
      </div>
      <div className="guide-item">
        <h2 className="guide-title">What body parts to work on what days?</h2>
        <p className="guide-content">The answer to this question would assume that the person asking is referring to body part splits. In this case, the way you split your days likely won’t matter too much, as long as you work every body part throughout the week.
        There may be some benefit into ensuring you don’t hit chest and shoulders or legs and back on consecutive days, but if you do, it probably won’t be that big of an issue depending on your overall strength levels.

        However, if you are looking to optimize your training by incorporating a higher training frequency (hitting each muscle group more often throughout the week), you may want to look into pairing certain muscle groups on certain workout days.</p>
        
      </div>

      <div className="guide-item">
        <h2 className="guide-title">What should a beginner do?</h2>
        <p className="guide-content">The best thing a beginner can do at the gym is seek out the help of a trained professional to assist them with learning the proper form of each exercise. Practicing the basics and establishing a solid foundation in terms of form will help a beginner lifter remain injury free throughout their life.

        If you are not in the position to hire a trained professional, you may want to proceed working out with some level of caution. The same recommendation of practicing the fundamentals still applies. Start off with light weight (the bar on barbell exercises) and record yourself performing exercises.</p>
        
      </div>

      <div className="guide-item">
        <h2 className="guide-title"> How much cardio should a beginner do?</h2>
        <p className="guide-content">Cardio recommendations will be highly dependent on your overall goal. For most, it may not be even necessary to perform additional cardio. Focusing on progressing the weight used in your workouts and getting stronger over time will have a more beneficial impact on your body composition than cardio will.
        For those looking to be generally healthy, light cardio might be beneficial. Bouts of walking will go a long way to aiding with body composition, recovery, and your ability to handle life stressors.
        For those looking to lose body fat, focus should be primarily on your diet. Once you plateau, you can then add in additional cardio as a means to increase your progress. Again, it might not even be necessary.</p>
        
      </div>

      <div className="guide-item">
        <h2 className="guide-title"> How can a Beginner build muscle?</h2>
        <p className="guide-content">By being consistent with their training, focusing on hitting each muscle group at least 2 times a week with an appropriate volume and weight for their abilities, and by progressing the weight used from workout to workout whenever possible.

Be consistent. Train hard. Progress the weight.

It takes time and it takes effort, but the process itself is pretty simple.</p>
        
      </div>
      
      {/* Add more guide items as needed */}
    </div>
  );
};

export default Guide;
