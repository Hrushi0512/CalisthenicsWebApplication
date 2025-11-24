import React from 'react';
import { Carousel } from 'react-bootstrap'; // Import Carousel component
import './Diet.css';

const Home = () => {
  return (
    <div className="container">
      <Carousel>
        <Carousel.Item>
          <div className="row">
            <div className="col-md-6 mb-4">
              <div className="card">
                <div className="row no-gutters">
                  <div className="col-md-6">
                    <img className="card-img" src="https://images.healthshots.com/healthshots/en/uploads/2023/09/01110237/New-Project-33-1600x900.jpg" alt="Card image cap" />
                  </div>
                  <div className="col-md-6">
                    <div className="card-body">
                      <p className="card-text"><b>PROTEIN : </b>
                    During workouts, protein intake plays a vital role,
                    Fueling muscle repair and growth, an essential goal.
                    As muscles work and strain, they tear and sore,
                    Protein steps in, aiding recovery to restore.
                    With amino acids replenishing, strength they'll store,
                    Enhancing performance and gains, leaving muscles wanting more.</p>
                      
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
                      <img className="card-img" src="https://www.starhealth.in/blog/wp-content/uploads/2022/07/Collage-images-of-foods-with-carbohydrates.jpg" alt="Card image cap" />
                    </div>
                    <div className="col-md-6">
                      <div className="card-body">
                        <p className="card-text"><b>CARBOHYDRATES : </b>
                        Carbohydrates intake during workouts, a fuel source to explore,
                        Providing energy for muscles, they help you endure.
                        From glycogen stores they draw, sustaining efforts galore,
                        With steady blood sugar levels, performance they restore.
                        For longer sessions or high-intensity, carbs are at the core,
                        Supporting endurance and power, leaving you wanting more.</p>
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
                      <img className="card-img" src="https://www.quickobook.com/uploads/media/5ff6b7df9d901.jpeg" alt="Card image cap" />
                    </div>
                    <div className="col-md-6">
                      <div className="card-body">
                        <p className="card-text"><b>HEALTHY FATS : </b>
                        Healthy fats during workouts provide sustained energy to explore,
                        Slow-burning fuel, they keep endurance at the core.
                        From avocado to nuts, they offer a nutritional store,
                        Helping to regulate hormones, performance they restore.
                        Incorporating omega-3s and monounsaturated, they support joints to endure,
                        Enhancing overall health, leaving you wanting more.</p>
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
                      <img className="card-img" src="https://cdn.shopify.com/s/files/1/1672/2599/files/micronutrients_1024x1024.jpg?v=1552467101" alt="Card image cap" />
                    </div>
                    <div className="col-md-6">
                      <div className="card-body">
                        <p className="card-text"><b>MICRONUTRIENTS : </b>
                        Micronutrients during workouts, essential for cells to soar,
                        Vitamins and minerals, they facilitate much more.
                        From iron for oxygen transport, to calcium for bones to adore,
                        They ensure optimal function, from muscle to every pore.
                        Antioxidants combat free radicals, keeping inflammation at the door,
                        Supporting recovery and performance, leaving you wanting more.</p>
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
                      <img className="card-img" src="https://extension.usu.edu/images/news_images/hydration-image.jpg" alt="Card image cap" />
                    </div>
                    <div className="col-md-6">
                      <div className="card-body">
                        <p className="card-text"><b>HYDRATION : </b>
                        Hydration during workouts, vital for performance to explore,
                        Water fuels every cell, keeping fatigue at the door.
                        Electrolytes maintain balance, ensuring muscles endure,
                        Preventing dehydration, a risk we can't ignore.
                        From sips to gulps, replenishing fluids galore,
                        Optimizing strength and stamina, leaving you wanting more..</p>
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
                      <img className="card-img" src="https://static.toiimg.com/photo/83714180.cms" alt="Card image cap" />
                    </div>
                    <div className="col-md-6">
                      <div className="card-body">
                        <p className="card-text"><b>CALORIE DEFICIT : </b>
                        The total amount of calories intake varies greatly depending on individual factors such as age, gender, weight, height, activity level, and specific fitness goal.
                        The size of the deficit varies depending on the rate of weight loss desired, but it's generally recommended to aim for a deficit of 500 to 1000 calories per day, which can result in a weight loss of about 1 to 2 pounds per week. </p>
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

export default Home;
