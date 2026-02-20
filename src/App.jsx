import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import AddStudent from "./components/AddStudent";
import StudentList from "./components/StudentList";


const App = () => {
  return (
    <Router>
        <Routes>
            <Route path='/' element={<AddStudent />}/>
            <Route path='/StudentList' element={<StudentList />}/>
        </Routes>
    </Router>

  )
}

export default App