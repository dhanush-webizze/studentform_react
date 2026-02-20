import React, { useEffect, useState } from 'react';
import "./StudentList.css";
import { Link, useNavigate } from "react-router-dom";
import { FaEdit } from "react-icons/fa";
import { MdDelete } from "react-icons/md";

const StudentList = () => {
  const [studentData, SetStudentData] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
   loadStudentData();
  }, []);

const loadStudentData = () => {
   const saved = JSON.parse(localStorage.getItem("students")) || [];
    SetStudentData(saved);
    console.log(saved);
}

const handleDelete = (index) =>{
    const existing = JSON.parse(localStorage.getItem("students")) || [];
    const updated = existing.filter((_,i) => i!==index);
    localStorage.setItem("students",JSON.stringify(updated));
    SetStudentData(updated);
}

const handleEdit = (index) =>{
  localStorage.setItem("editIndex",index);
  navigate("/");
}

  return (
    <div className='main-div'>
      <div className='header'>
        <h3 className='h3'>Student Portal</h3>
        <div className='btns'>
          <Link to='/' >
            <button className='header-btn'>Add Student</button>
          </Link>

          <Link to='/StudentList' >
            <button className='header-btn'>Student List</button>
          </Link>
        </div>
      </div>

      <div className="container">
        <div className="sub-con">
          <div className="stu-list">
            <h3 className='h3'>Student List</h3>
            <p className='p'>Manage and view all registered students </p>
          </div>
          <div className="search-box">
            <input type="text" placeholder='  Search Students........' />
          </div>
        </div>

        {studentData.length === 0 ? (
          <p className='mes-p'>No students listed yet.</p>
        ) : (
          <table className='student-table'>
            <thead>
              <tr>
                <th>S.No</th>
                <th>NAME</th>
                <th>EMAIL</th>
                <th>COURSE</th>
                <th>DATEOFBIRTH</th>
                <th>GENDER</th>
                <th>ACTIONS</th>
              </tr>
            </thead>

            <tbody>
              {studentData.map((student, index) => {
                return (
                  <tr key={index}>
                    <td>{index + 1}</td>
                    <td>{student.name}</td>
                    <td>{student.email}</td>
                    <td>{student.course}</td>
                    <td>{student.dob}</td>
                    <td>{student.gender}</td>
                    <td>
                        <FaEdit onClick={() =>handleEdit(index)} size={20} color='red' cursor="pointer" />
                        <MdDelete onClick={() =>handleDelete(index)} size={25} color='darkgrey' cursor="pointer" />
                    </td>
                  </tr>
                )
              })}
            </tbody>

          </table>
        )}


      </div>
    </div>
  )
}
export default StudentList