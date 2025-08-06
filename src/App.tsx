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
import AddStudent from "./pages/student/AddStudent";
import StudentList from "./pages/student/StudentList";
import EditStudent from "./pages/student/EditStudent";
import AddClassTeacher from "./pages/class-teacher/AddClassTeache";
import ClassTeacherList from "./pages/class-teacher/ClassTeacherList";
import EditClassTeacher from "./pages/class-teacher/EditClassTeacher";
import AddClassSubject from "./pages/class-subject/AddClassSubject";
import ClassSubjectList from "./pages/class-subject/ClassSubjectList";
import EditClassSubject from "./pages/class-subject/EditClassSubject";
import AddTeacherSubject from "./pages/teacher-subject/AddTeacherSubject";
import TeacherSubjectList from "./pages/teacher-subject/TeacherSubjectList";
import EditTeacherSubject from "./pages/teacher-subject/EditTeacherSubject";
import AddEvent from "./pages/event/AddEvent";
import EventList from "./pages/event/EventList";
import EditEvent from "./pages/event/EditEvent";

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
              <Route path="addteacher" element={<AddTeacher />} />
              <Route path="teacherlist" element={<TeacherList />} />
              <Route path={`/teacher/:id`} element={<EditTeacher />} />

              {/* student */}
              <Route path="addstudent" element={<AddStudent />} />
              <Route path="studentlist" element={<StudentList />} />
              <Route path={`/student/:id`} element={<EditStudent />} />

              {/* class-teacher */}
              <Route path="addclassteacher" element={<AddClassTeacher/>} />
              <Route path="classteacherlist" element={<ClassTeacherList/>} />
              <Route path={`/classteacher/:id`} element={<EditClassTeacher/>} />

             {/* class-subject */}
              <Route path="addclasssubject" element={<AddClassSubject/>} />
              <Route path="classsubjectlist" element={<ClassSubjectList/>} />'
              <Route path={`/classsubject/:id`} element={<EditClassSubject/>} />

              {/* teacher-subject */}
              <Route path="addteachersubject" element={<AddTeacherSubject/>} />
              <Route path="teachersubjectlist" element={<TeacherSubjectList/>} />
              <Route path={`/teachersubject/:id`} element={<EditTeacherSubject/>} />

              {/* event */}
              <Route path="addevent" element={<AddEvent/>} />
              <Route path="eventlist" element={<EventList/>} />
              <Route path={`/event/:id`} element={<EditEvent/>} />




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
