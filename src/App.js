import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Home from "./pages/Home";
import PrivateRoute from "./components/PrivateRoute";
import AdminPrivateRoute from "./components/AdminPrivateRoute";
import QuestionForm from "./components/QuestionForm";
import NotFound from "./pages/NotFound";
import QuizQuestions from  "./components/QuizQuestions"

import validUser from  "./pages/validUser"
function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
<Route path ="/notvaliduser" element ={<validUser/>}/>
        <Route
          path="/createform"
          element={
            <AdminPrivateRoute>
              <QuestionForm />
             </AdminPrivateRoute>
          }
        />

         <Route
          path="/"
          element={
            <AdminPrivateRoute>
              <Home/>
            </AdminPrivateRoute>
          }
        />
        <Route
  path="/quizquestions/:id"
  element={
    <AdminPrivateRoute>
      <QuizQuestions />
    </AdminPrivateRoute>
  }
/>
        <Route path="*" element={<NotFound />} />
      </Routes>
      
    </BrowserRouter>
  );
}

export default App;