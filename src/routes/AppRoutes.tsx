import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import UserRoutes from "./UserRotues";
import AdminRoutes from "./AdminRoutes";
import SignIn from "../admin/SignIn";
import SignUp from "../admin/SignUp";
import { GoogleOAuthProvider } from '@react-oauth/google'; // Giả sử đã cài đặt @react-oauth/google
import AdminPrivateRoute from "../components/admin/AdminPrivateRoute";

export default function AppRoutes() {
  return (
     <GoogleOAuthProvider clientId="479133427846-crnc4bpr78o6u947kah1m1le55prc7jv.apps.googleusercontent.com">
    <Router>
      <Routes>
        {/* Client */}
        <Route path="*"  element= {<UserRoutes/>} />

        {/* Admin */} 
        <Route path="/signin" element={<SignIn/>} />
        <Route path="/signup" element={<SignUp/>} />
       <Route
            path="/admin/*"
            element={<AdminPrivateRoute element={<AdminRoutes />} />}
          />
      </Routes>
    </Router>
    </GoogleOAuthProvider>
  );
}