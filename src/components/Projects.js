import React from "react";
import "./Projects.css";

const projects = [
  { title: "Project 1", desc: "Description 1" },
  { title: "Project 2", desc: "Description 2" },
  { title: "Project 3", desc: "Description 3" },
  { title: "Project 4", desc: "Description 4" },
];

export default function Projects() {
  return (
    <div className="projects-grid">
      {projects.map((p, i) => (
        <div key={i} className="card">
          <h3>{p.title}</h3>
          <p>{p.desc}</p>
        </div>
      ))}
    </div>
  );
}
