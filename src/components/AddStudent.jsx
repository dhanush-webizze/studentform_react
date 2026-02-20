import { useEffect, useState } from 'react';
import "./AddStudent.css";
import { Link, useNavigate } from "react-router-dom";

const AddStudent = () => {
    const navigate = useNavigate();

    const [name, SetName] = useState("");
    const [email, SetEmail] = useState("");
    const [course, SetCourse] = useState("");
    const [dob, SetDob] = useState("");
    const [gender, SetGender] = useState("");
    const [editIndex, setEditIndex] = useState(null);
    const [students,SetStudents] = useState([]);

    useEffect(() => {
        const saved = JSON.parse(localStorage.getItem("students")) || [];
        SetStudents(saved);
        
        const index = localStorage.getItem("editIndex");
        console.log(index);
        

        if (index !== null) { 
            const s = saved[index];
            setEditIndex(Number(index));

            if (s) {
                SetName(s.name);
                SetEmail(s.email);
                SetCourse(s.course);
                SetDob(s.dob);
                SetGender(s.gender);
            }
        }
    }, []);

    const handleSubmit = () => {
        if (!name || !email || !course || !dob || !gender) {
            alert("Please fill all required fields");
            return;
        }

        const newStudent = { name, email, course, dob, gender };
        let updatedStudents = [...students];

        
        if (editIndex !== null) {
            updatedStudents[editIndex] = newStudent;
            alert("Student Updated Successfully!");
            localStorage.removeItem("editIndex");
        } 
        
        else {
            updatedStudents.push(newStudent);
            alert("Student Added Successfully!");
        } 

        
        localStorage.setItem("students", JSON.stringify(updatedStudents));
        navigate("/StudentList");

        clearForm();
    };

    const clearForm = () => {
        SetName("");
        SetEmail("");
        SetCourse("");
        SetDob("");
        SetGender("");
        setEditIndex(null);
    };

    return (
        <div className='main-div'>
            <div className='container-1'>
                <h3 className='h3'>Student Portal</h3>
                <div className='btns-top'>
                    <Link to='/' >
                        <button className='btn-top'>Add Student</button>
                    </Link>
                    <Link to='/StudentList' >
                        <button className='btn-top'>Student List</button>
                    </Link>
                </div>
            </div>

            <div className='main-stu-form-con'>
                <div className='container-2'>
                    <div className='stu-entry-form-top'>
                        <h3 className='h3'>Student form entry</h3>
                        <p className='p'>Fill in the details to register a new student</p>
                    </div>

                    <div className='inputs'>
                        <label className="l-name">NAME<span className="required">*</span></label>
                        <input value={name} onChange={(e) => SetName(e.target.value)} className="input" type="text" placeholder="Enter student name" />

                        <label className="l-email">EMAIL<span className="required">*</span></label>
                        <input value={email} onChange={(e) => SetEmail(e.target.value)} className="input" type="email" placeholder="student@gmail.com" />

                        <label className="l-course">COURSE<span className="required">*</span></label>
                        <select value={course} onChange={(e) => SetCourse(e.target.value)} className="input-course">
                            <option value="">Select Course</option>
                            <option value="Computer Science">Computer Science</option>
                            <option value="Engineering">Engineering</option>
                            <option value="Business Administration">Business Administration</option>
                            <option value="Mathematics">Mathematics</option>
                            <option value="Literature">Literature</option>
                        </select>

                        <label className="l-dob">DATE OF BIRTH<span className="required">*</span></label>
                        <input value={dob} onChange={(e) => SetDob(e.target.value)} className="input" type="date" />

                        <div className='gender-form'>
                            <label> GENDER <span className='required'>*</span></label>
                            <div className='gender-row'>
                                <label className='gender-option'>
                                    <input value="male" checked={gender === "male"} onChange={(e) => SetGender(e.target.value)} type='radio' name='Gender' />Male
                                </label>
                                <label className='gender-option'>
                                    <input value="female" checked={gender === "female"} onChange={(e) => SetGender(e.target.value)} type='radio' name='Gender' />Female
                                </label>
                            </div>
                        </div>
                    </div>

                    <div className='btns-down'>
                        <button onClick={handleSubmit} className='btn-down'>
                            {editIndex !== null ? "Update Student" : "Add Student"}
                        </button>

                        <button onClick={clearForm} className='btn-down'>Clear Form</button>
                    </div>

                </div>

                <div className='container-3'>
                    <div className='system-online'>
                        <h3 className='h3-text'>System Online</h3>
                        <p className='p'>Ready to accept student data</p>
                    </div>

                    <div className='con-1and2'>
                        <div className='con-1'>
                            <p className='p-ts'>TOTAL STUDENTS</p>
                            <h2 className='h2-con-1'>{students.length}</h2>
                            <h6 className='h6-green'>12% this month</h6>
                        </div>

                        <div className='con-2 '>
                            <p className='p-ac'>ACTIVE COURSES</p>
                            <h2 className='h2-con-2'>24</h2>
                            <h6 className='h6-blue'>6 Departments</h6>
                        </div>
                    </div>

                </div>
            </div>
        </div>
    );
};

export default AddStudent;