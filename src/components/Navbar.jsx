import React from "react";
import { BrowserRouter as Router, Link, Routes, Route } from 'react-router-dom';
import Guide from "./Guide";
import './navbar.css'; // Import CSS file for styling
import Home from "./Home";
import Workout from "./Workout";
import Diet from "./Diet";
import Challenges from "./Challenges";
import BMTest from "./BMTest";
import WorkoutResultPage from "./WorkoutResultPage";

const NavBar = () => {
  return (
    <Router>
      <nav className="navbar navbar-expand-lg navbar-light bg-dark">
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
          aria-controls="navbarNav"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>
        <div className="collapse navbar-collapse justify-content-end" id="navbarNav">
          <ul className="navbar-nav">
            <li className="nav-item">
              <Link to="/" className="nav-link" activeClassName="active">
                Home
              </Link>
            </li>
            <li className="nav-item">
              <Link to="/workout" className="nav-link" activeClassName="active">
                Workouts
              </Link>
            </li>
            <li className="nav-item">
              <Link to="/guide" className="nav-link" activeClassName="active">
                Guides
              </Link>
            </li>
            <li className="nav-item">
              <Link to="/diet" className="nav-link" activeClassName="active">
                Diet
              </Link>
            </li>
            <li className="nav-item">
              <Link to="/challenges" className="nav-link" activeClassName="active">
                Challenges
              </Link>
            </li>
            <li className="nav-item">
              <Link to="/BMTest" className="nav-link" activeClassName="active">
                BMTest
              </Link>
            </li>
          </ul>
        </div>
      </nav>
      <hr />
      <Routes>
        <Route exact path="/" element={<Home />} />
        <Route path="/guide" element={<Guide />} />
        <Route path="/workout" element={<Workout />} />
        <Route path="/diet" element={<Diet />} />
        <Route path="/challenges" element={<Challenges />} />
        <Route path="/BMTest" element={<BMTest />} />
        <Route path="/workoutResult" element={<WorkoutResultPage />} />
      </Routes>
    </Router>
  );
};

export default NavBar;
