import React from "react";
import ProfileCard from "./components/ProfileCard";
import "./App.css";

function App() {
  const profiles = [
    {
      id: 1,
      name: "Swetha",
      role: "Full Stack Development Intern",
      description: "Interested in building responsive web applications."
    },
    {
      id: 2,
      name: "Bharath",
      role: "Frontend Developer",
      description: "Enjoys working with React and UI design."
    },
    {
      id: 3,
      name: "Ninja",
      role: "Backend Developer",
      description: "Focused on APIs and database management."
    },
    {
      id: 4,
      name: "Kashi",
      role: "UI/UX Designer",
      description: "Passionate about creating intuitive user experiences."
    },
    {
      id: 5,
      name: "Nobita",
      role: "Software Engineer",
      description: "Works on scalable and efficient web applications."
    }
  ];

  return (
    <div className="app">
      <h1>Interactive Profile Cards</h1>

      <div className="card-container">
        {profiles.map((profile) => (
          <ProfileCard
            key={profile.id}
            name={profile.name}
            role={profile.role}
            description={profile.description}
          />
        ))}
      </div>
    </div>
  );
}

export default App;

