
import { BrowserRouter } from "react-router-dom";

import { AuthProvider } from "./context/AuthContext";
import { AssignmentProvider } from "./context/AssignmentContext";

import AppRoutes from "./routes/AppRoutes";
import ErrorBoundary from "./components/common/ErrorBoundary";

export default function App() {
  return (
    <ErrorBoundary>
      <BrowserRouter>
        <AuthProvider>
          <AssignmentProvider>
            <AppRoutes />
          </AssignmentProvider>
        </AuthProvider>
      </BrowserRouter>
    </ErrorBoundary>
  );
}
