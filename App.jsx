// src/App.js
import React, { useState, useEffect } from 'react';
import './App.css';

function App() {
  // Sample student data
  const [students, setStudents] = useState([
    { id: 1, name: 'John Doe', rollNumber: '2023001' },
    { id: 2, name: 'Jane Smith', rollNumber: '2023002' },
    { id: 3, name: 'Alice Johnson', rollNumber: '2023003' },
    { id: 4, name: 'Bob Williams', rollNumber: '2023004' },
    { id: 5, name: 'Sarah Brown', rollNumber: '2023005' },
  ]);

  const [searchTerm, setSearchTerm] = useState('');
  const [filteredStudents, setFilteredStudents] = useState(students);

  // Update filtered students when search term changes
  useEffect(() => {
    const filtered = students.filter(student => 
      student.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      student.rollNumber.includes(searchTerm)
    );
    setFilteredStudents(filtered);
  }, [searchTerm, students]);

  const handleSearch = (e) => {
    setSearchTerm(e.target.value);
  };

  return (
    <div className="app">
      <h1>Student Portal</h1>
      <div className="search-container">
        <input
          type="text"
          placeholder="Search by name or roll number..."
          value={searchTerm}
          onChange={handleSearch}
          className="search-input"
        />
      </div>
      <div className="student-list">
        {filteredStudents.length > 0 ? (
          <table className="student-table">
            <thead>
              <tr>
                <th>Roll Number</th>
                <th>Name</th>
              </tr>
            </thead>
            <tbody>
              {filteredStudents.map(student => (
                <tr key={student.id}>
                  <td>{student.rollNumber}</td>
                  <td>{student.name}</td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : (
          <p className="no-results">No students found matching your search.</p>
        )}
      </div>
    </div>
  );
}

export default App;