import React, { useState } from 'react';

const StudentList = () => {
  // Local array of students
  const students = [
    { name: 'Alice', marks: 85 },
    { name: 'Bob', marks: 92 },
    { name: 'Charlie', marks: 78 },
    { name: 'Diana', marks: 88 },
    { name: 'Evan', marks: 95 },
    { name: 'Fiona', marks: 81 },
    { name: 'George', marks: 79 },
    { name: 'Hannah', marks: 90 }
  ];

  const [currentPage, setCurrentPage] = useState(1);
  const studentsPerPage = 3;

  // Calculate total pages
  const totalPages = Math.ceil(students.length / studentsPerPage);

  // Get current students for the page
  const indexOfLastStudent = currentPage * studentsPerPage;
  const indexOfFirstStudent = indexOfLastStudent - studentsPerPage;
  const currentStudents = students.slice(indexOfFirstStudent, indexOfLastStudent);

  // Handle page navigation
  const nextPage = () => {
    if (currentPage < totalPages) {
      setCurrentPage(currentPage + 1);
    }
  };

  const prevPage = () => {
    if (currentPage > 1) {
      setCurrentPage(currentPage - 1);
    }
  };

  return (
    <div style={{ padding: '20px' }}>
      <h2>Student List</h2>
      
      <div>
        {currentStudents.map((student, index) => (
          <div key={index} style={{ 
            border: '1px solid #ccc', 
            padding: '10px', 
            margin: '5px 0',
            borderRadius: '4px'
          }}>
            <strong>Name:</strong> {student.name} <br />
            <strong>Marks:</strong> {student.marks}
          </div>
        ))}
      </div>

      <div style={{ marginTop: '20px' }}>
        <button 
          onClick={prevPage} 
          disabled={currentPage === 1}
          style={{ marginRight: '10px' }}
        >
          Previous
        </button>
        
        <span>Page {currentPage} of {totalPages}</span>
        
        <button 
          onClick={nextPage} 
          disabled={currentPage === totalPages}
          style={{ marginLeft: '10px' }}
        >
          Next
        </button>
      </div>
    </div>
  );
};

export default StudentList; 

/*import React from 'react';
import { connect } from 'react-redux';
import { sortAscending, sortDescending } from './store';

const StudentList = ({ students, sortAscending, sortDescending }) => {
  return (
    <div style={{ padding: '20px' }}>
      <h2>Student List</h2>
      
      <div style={{ marginBottom: '20px' }}>
        <button onClick={sortAscending} style={{ marginRight: '10px' }}>
          Sort Ascending
        </button>
        <button onClick={sortDescending}>
          Sort Descending
        </button>
      </div>

      <table border="1" style={{ width: '300px', borderCollapse: 'collapse' }}>
        <thead>
          <tr>
            <th>Name</th>
            <th>Marks</th>
          </tr>
        </thead>
        <tbody>
          {students.map(student => (
            <tr key={student.id}>
              <td style={{ padding: '8px' }}>{student.name}</td>
              <td style={{ padding: '8px' }}>{student.marks}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

const mapStateToProps = (state) => ({
  students: state.students
});

const mapDispatchToProps = {
  sortAscending,
  sortDescending
};

export default connect(mapStateToProps, mapDispatchToProps)(StudentList); */