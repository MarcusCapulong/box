// src/App.jsx
import React from 'react'
import './App.css'

const Header = ({ name }) => <h2 className="student-name">{name}</h2>;

const Box = ({ code }) => (
  <div className="pink-square">
    <span className="subject-text">{code}</span>
  </div>
);

function App() {
  const studentData = {
    fullName: "Marcus Noel L. Capulong",
    subjectCode: "CPEITEL"
  };

  return (
    <div className="main-container">
      <Header name={studentData.fullName} />
      <Box code={studentData.subjectCode} />
    </div>
  );
}

export default App;