
import { useAuth } from "../context/AuthContext";

export default function AdminDashboard() {
  const { user } = useAuth();

  return (
    <div className="max-w-6xl mx-auto">

      <div className="mb-8">
        <h1 className="text-2xl font-semibold tracking-tight">
          Dashboard
        </h1>

        <p className="text-sm text-gray-500 mt-2">
          Welcome back, {user.name}. Manage your assignments here.
        </p>
      </div>

      <div className="border border-[#EAEAEA] bg-white rounded-md p-6">
        <h2 className="font-medium text-base">
          Assignment overview
        </h2>

        <p className="text-sm text-gray-500 mt-2">
          Your created assignments and student progress will appear here.
        </p>
      </div>

    </div>
  );
}
