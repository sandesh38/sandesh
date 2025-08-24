// src/components/Projects.js
import React from "react";

function Projects() {
  return (
    <section className="projects">
      <h2>My Projects</h2>
      <div className="project-list">
        <div className="project-card">
          <h3>Portfolio Website</h3>
          <p>A personal portfolio to showcase my skills and projects.</p>
        </div>
        <div className="project-card">
          <h3>Todo App</h3>
          <p>A simple React app to add, edit, and delete tasks.</p>
        </div>
        <div className="project-card">
          <h3>Weather App</h3>
          <p>An app that shows live weather data using an API.</p>
        </div>
      </div>
    </section>
  );
}
export default Projects;