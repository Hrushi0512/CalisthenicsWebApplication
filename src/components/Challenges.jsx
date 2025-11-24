import React from 'react';
import { Carousel } from 'react-bootstrap'; // Import Carousel component
import './Challenges.css';

const Challenges = () => {
  return (
    <div className="container">
      <Carousel>
        <Carousel.Item>
          <div className="row">
            <div className="col-md-6 mb-4">
              <div className="card">
                <div className="row no-gutters">
                  <div className="col-md-6">
                    <img className="card-img" src="https://longevity.technology/lifestyle/wp-content/uploads/2023/02/man-doing-Calisthenics-outdoors.jpg" alt="Card image cap" />
                  </div>
                  <div className="col-md-6">
                    <div className="card-body">
                      <p className="card-text"><b>NO METHADOLOGY : </b>
                      Lack of structured training can lead to stagnant performance and difficulty in achieving fitness goals.
                    Without proper form and progression, the risk of injury rises, hindering long-term participation.
                    Random exercises may not target specific muscle groups effectively, leading to imbalanced development.
                    Absence of clear goals and progression may result in decreased motivation and adherence to training.
                    Without a systematic approach, individuals may become frustrated with their lack of results, leading to disillusionment with calisthenics.</p>
                      
                    </div>
                  </div>
                </div>
              </div>
            </div>
            {/* Add more cards */}
            {/* Repeat the card structure for additional items */}
          </div>
        </Carousel.Item>
        <Carousel.Item>
            <div className="col-md-6 mb-4">
                <div className="card">
                  <div className="row no-gutters">
                    <div className="col-md-6">
                      <img className="card-img" src="https://cdn.muscleandstrength.com/sites/default/files/field/feature-wide-image/workout/man-calisthenics-workout-outside-1000.jpg" alt="Card image cap" />
                    </div>
                    <div className="col-md-6">
                      <div className="card-body">
                        <p className="card-text"><b>NOT SUSTAINABLE : </b>
                        Without adequate rest and recovery, overtraining becomes a risk, leading to burnout and injury.
                    Without structured progression, individuals may struggle to advance in difficulty, stalling motivation and results.
                    Ignoring nutritional needs can hinder performance and recovery, impeding long-term progress.
                    Without clear, achievable goals, motivation wanes, and commitment dwindles over time.
                    Insufficient focus on recovery strategies can lead to chronic fatigue and decreased performance over time.</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
        </Carousel.Item>
        <Carousel.Item>
            <div className="col-md-6 mb-4">
                <div className="card">
                  <div className="row no-gutters">
                    <div className="col-md-6">
                      <img className="card-img" src="https://backinmotionsspt.com/wp-content/uploads/2020/01/AdobeStock_135845464-scaled-1.jpeg" alt="Card image cap" />
                    </div>
                    <div className="col-md-6">
                      <div className="card-body">
                        <p className="card-text"><b>NOT PROPER STRENGTH TRAINING : </b>
                        Focusing solely on certain exercises may lead to imbalances in muscle development, increasing the risk of injury.
                    Without a structured strength program, individuals may struggle to increase resistance or difficulty over time, stunting growth.
                    Lack of progressive overload can result in stagnant strength gains, hindering overall progress.
                    Neglecting certain muscle groups or movement patterns can lead to incomplete physical development and functional limitations.
                    Repeating the same exercises excessively without variation can lead to overuse injuries and chronic strain.</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
        </Carousel.Item>
        <Carousel.Item>
            <div className="col-md-6 mb-4">
                <div className="card">
                  <div className="row no-gutters">
                    <div className="col-md-6">
                      <img className="card-img" src="https://static.toiimg.com/thumb/imgsize-23456,msid-85515750,width-600,resizemode-4/85515750.jpg" alt="Card image cap" />
                    </div>
                    <div className="col-md-6">
                      <div className="card-body">
                        <p className="card-text"><b>DOING TOO MUCH EXERCISES : </b>
                        Performing too many exercises without adequate rest can lead to overtraining, fatigue, and decreased performance.
                    Diluting efforts across numerous exercises may hinder skill acquisition and mastery of key movements.
                    More isn't always better; focusing on quality over quantity ensures optimal muscle stimulation and growth.
                    Performing a high volume of exercises without proper form or recovery increases the likelihood of injury.
                    Trying to fit in too many exercises can lead to longer workout durations, making it harder to maintain consistency.</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
        </Carousel.Item>

      </Carousel>
      
    </div>
  );
};

export default Challenges;
