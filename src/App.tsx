import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import Login from "./pages/authpages/Login";
import PrivateLayout from "./pages/authlayout/PrivateLayout";
import DashBoardCard from "./components/common/DashboardCard";
import UserDetails from "./pages/private/UserDetails";
import PrivateRoute from "./components/route/PrivateRoute";
import ClassList from "./pages/class/ClassList";
import AddClass from "./pages/class/AddClass";
import EditClass from "./pages/class/EditClass";
import AddSubject from "./pages/subject/AddSubject";
import SubjectList from "./pages/subject/SubjectList";
import EditSubject from "./pages/subject/EditSubject";
import AddTeacher from "./pages/teacher/AddTeacher";
import TeacherList from "./pages/teacher/TeacherList";
import EditTeacher from "./pages/teacher/EditTeacher";

function App() {
  return (
    <>
      <Router>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route element={<PrivateRoute />}>
            <Route path="/" element={<PrivateLayout />}>
              <Route index element={<DashBoardCard />} />
              <Route path="dashboard" element={<DashBoardCard />} />

              {/* class */}
              <Route path="addclass" element={<AddClass />} />
              <Route path="classlist" element={<ClassList />} />
              <Route path={`/class/:id`} element={<EditClass />} />

              {/* subject */}
              <Route path="addsubject" element={<AddSubject />} />
              <Route path="subjectlist" element={<SubjectList />} />
              <Route path={`/subject/:id`} element={<EditSubject />} />

              {/* teacher */}
              <Route path="addteacher" element={<AddTeacher/>}/>
              <Route path="teacherlist" element={<TeacherList/>}/>
              <Route path={`/teacher/:id`} element={<EditTeacher/>}/>


              
              {/* users */}
              <Route path="user-details" element={<UserDetails />} />
            </Route>
          </Route>
        </Routes>
      </Router>
      <ToastContainer
        position="top-center"
        autoClose={3000}
        closeOnClick
        draggable
      />
    </>
  );
}

export default App;
