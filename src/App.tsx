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
import AddEnrollment from "./pages/enrollment/AddEnrollment";
import EnrollmentList from "./pages/enrollment/EnrollmentList";
import AddFeeStructure from "./pages/fee-structure/AddFeeStructure";
import FeeStructureList from "./pages/fee-structure/FeeStructureList";
import EditFeeStructure from "./pages/fee-structure/EditFeeStructure";
import AddStudentFees from "./pages/student-fees/AddStudentFees";
import EditStudentFees from "./pages/student-fees/EditStudentFees";
import StudentFeesList from "./pages/student-fees/StudentFeesList";
import PayStudentFeeList from "./pages/pay-student-fee/PayStudentFeeList";

function App() {
  return (
    <>
      <Router>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route element={<PrivateRoute />}>
            <Route path="/" element={<PrivateLayout />}>
              <Route index element={<DashBoardCard />} />
              <Route path="/dashboard" element={<DashBoardCard />} />
              {/* class */}
              <Route path="/class-list/add-class" element={<AddClass />} />
              <Route path="/class-list" element={<ClassList />} />
              <Route path={`/class-list/class/:id`} element={<EditClass />} />
              {/* subject */}
              <Route
                path="/subject-list/add-subject"
                element={<AddSubject />}
              />
              <Route path="/subject-list" element={<SubjectList />} />
              <Route
                path={`/subject-list/subject/:id`}
                element={<EditSubject />}
              />
              {/* teacher */}
              <Route
                path="/teacher-list/add-teacher"
                element={<AddTeacher />}
              />
              <Route path="teacher-list" element={<TeacherList />} />
              <Route
                path={`/teacher-list/teacher/:id`}
                element={<EditTeacher />}
              />
              {/* student */}
              <Route
                path="/student-list/add-student"
                element={<AddStudent />}
              />
              <Route path="/student-list" element={<StudentList />} />
              <Route
                path={`/student-list/student/:id`}
                element={<EditStudent />}
              />
              {/* class-teacher */}
              <Route
                path="/class-teacher-list/add-class-teacher"
                element={<AddClassTeacher />}
              />
              <Route
                path="/class-teacher-list"
                element={<ClassTeacherList />}
              />
              <Route
                path={`/class-teacher-list/class-teacher/:id`}
                element={<EditClassTeacher />}
              />
              {/* class-subject */}
              <Route
                path="/class-subject-list/add-class-subject"
                element={<AddClassSubject />}
              />
              <Route
                path="/class-subject-list"
                element={<ClassSubjectList />}
              />

              <Route
                path={`/class-subject-list/class-subject/:id`}
                element={<EditClassSubject />}
              />
              {/* teacher-subject */}
              <Route
                path="/teacher-subject-list/add-teacher-subject"
                element={<AddTeacherSubject />}
              />
              <Route
                path="/teacher-subject-list"
                element={<TeacherSubjectList />}
              />
              <Route
                path={`/teacher-subject-list/teacher-subject/:id`}
                element={<EditTeacherSubject />}
              />
              {/* event */}
              <Route path="/event-list/add-event" element={<AddEvent />} />
              <Route path="/event-list" element={<EventList />} />
              <Route path={`/event-list/event/:id`} element={<EditEvent />} />
              {/* enrollment */}
              <Route
                path="/enrollment-list/add-enrollment"
                element={<AddEnrollment />}
              />
              <Route path="/enrollment-list" element={<EnrollmentList />} />
              {/* fee structure */}
              <Route
                path="/fee-structure-list/add-fee-structure"
                element={<AddFeeStructure />}
              />
              <Route
                path="/fee-structure-list"
                element={<FeeStructureList />}
              />
              <Route
                path={`/fee-structure-list/fee-structure/:id`}
                element={<EditFeeStructure />}
              />
              {/* student fees */}
              <Route
                path="/student-fee-list/add-student-fee"
                element={<AddStudentFees />}
              />
              <Route path="/student-fee-list" element={<StudentFeesList />} />
              <Route
                path={`/student-fee-list/student-fee/:id`}
                element={<EditStudentFees />}
              />
              {/* pay student fee */}
              <Route
                path="/pay-student-fee-list"
                element={<PayStudentFeeList />}
              />
              {/* users */}
              <Route path="/user-details" element={<UserDetails />} />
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
      <ToastContainer
        position="top-center"
        autoClose={3000}
        closeOnClick
        draggable
        toastClassName="w-full max-w-[90%] mx-auto rounded-md shadow text-white bg-[#333]"
      />
    </>
  );
}

export default App;
