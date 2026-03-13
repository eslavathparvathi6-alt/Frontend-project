import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import ApplicationReviewPage from "./Pages/Landlord/ApplicationReviewPage";
import RoleProtectedRoute from "./Routes/RoleProtectedRoute";

function App() {
  return (
    <Router>
      <Routes>

        <Route
          path="/landlord/applications"
          element={
            <RoleProtectedRoute allowedRoles={["landlord","agent"]}>
              <ApplicationReviewPage />
            </RoleProtectedRoute>
          }
        />

      </Routes>
    </Router>
  );
}

export default App;