
import { Link } from "react-router-dom";
import {
  ClipboardList,
  CheckCircle2,
  Clock3,
  ArrowRight,
  CalendarDays,
} from "lucide-react";

import { useAuth } from "../context/AuthContext";
import { useAssignments } from "../context/AssignmentContext";

export default function StudentDashboard() {
  const { user } = useAuth();
  const { assignments } = useAssignments();

  // Get assignments assigned to the logged-in student
  const myAssignments = assignments.filter((assignment) =>
    assignment.assignedTo?.includes(user.id)
  );

  // Calculate submission statistics
  const submittedAssignments = myAssignments.filter(
    (assignment) =>
      assignment.submissions?.[user.id]?.status === "submitted"
  );

  const pendingAssignments = myAssignments.filter(
    (assignment) =>
      assignment.submissions?.[user.id]?.status !== "submitted"
  );

  const total = myAssignments.length;
  const submitted = submittedAssignments.length;
  const pending = pendingAssignments.length;

  const progress = total > 0
    ? Math.round((submitted / total) * 100)
    : 0;

  // Sort pending assignments by due date
  const upcomingAssignments = [...pendingAssignments]
    .sort(
      (a, b) =>
        new Date(a.dueDate) - new Date(b.dueDate)
    )
    .slice(0, 4);

  const stats = [
    {
      label: "Total assignments",
      value: total,
      icon: ClipboardList,
      color: "text-[#7655A6]",
      bg: "bg-[#F3EFF8]",
    },
    {
      label: "Submitted",
      value: submitted,
      icon: CheckCircle2,
      color: "text-green-600",
      bg: "bg-green-50",
    },
    {
      label: "Pending",
      value: pending,
      icon: Clock3,
      color: "text-amber-600",
      bg: "bg-amber-50",
    },
  ];

  const formatDate = (date) => {
    if (!date) return "No due date";

    return new Date(`${date}T00:00:00`).toLocaleDateString(
      "en-IN",
      {
        day: "numeric",
        month: "short",
        year: "numeric",
      }
    );
  };

  return (
    <div className="max-w-6xl mx-auto space-y-8">

      {/* Welcome Section */}
      <section>
        <h1 className="text-2xl font-semibold tracking-tight text-gray-900">
          Welcome back, {user.name}
        </h1>

        <p className="text-sm text-gray-500 mt-2">
          Here's an overview of your assignments and progress.
        </p>
      </section>

      {/* Statistics */}
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {stats.map((stat) => {
          const Icon = stat.icon;

          return (
            <div
              key={stat.label}
              className="bg-white border border-[#EAEAEA] rounded-md p-5"
            >
              <div className="flex items-center justify-between">
                <p className="text-sm text-gray-500">
                  {stat.label}
                </p>

                <div className={`p-2 rounded-md ${stat.bg}`}>
                  <Icon size={18} className={stat.color} />
                </div>
              </div>

              <h2 className="text-2xl font-semibold mt-4 text-gray-900">
                {stat.value}
              </h2>
            </div>
          );
        })}
      </section>

      {/* Progress Section */}
      <section className="bg-white border border-[#EAEAEA] rounded-md p-5">
        <div className="flex items-center justify-between gap-4 mb-4">
          <div>
            <h2 className="text-sm font-semibold text-gray-900">
              Your progress
            </h2>

            <p className="text-xs text-gray-500 mt-1">
              Track your assignment completion.
            </p>
          </div>

          <span className="text-lg font-semibold text-[#7655A6]">
            {progress}%
          </span>
        </div>

        <div className="w-full h-2 bg-gray-100 rounded-full overflow-hidden">
          <div
            className="h-full bg-[#7655A6] rounded-full transition-all duration-300"
            style={{ width: `${progress}%` }}
          />
        </div>

        <p className="text-xs text-gray-500 mt-3">
          {submitted} of {total} assignments completed
        </p>
      </section>

      {/* Upcoming Assignments */}
      <section className="bg-white border border-[#EAEAEA] rounded-md">

        <div className="flex items-center justify-between gap-4 px-5 py-4 border-b border-[#EAEAEA]">
          <div>
            <h2 className="text-sm font-semibold text-gray-900">
              Pending assignments
            </h2>

            <p className="text-xs text-gray-500 mt-1">
              Assignments that still need your attention.
            </p>
          </div>

          <Link
            to="/student/assignments"
            className="text-xs text-[#7655A6] flex items-center gap-1 hover:underline"
          >
            View all
            <ArrowRight size={14} />
          </Link>
        </div>

        {upcomingAssignments.length === 0 ? (
          <div className="py-12 px-5 text-center">
            <CheckCircle2
              size={28}
              className="mx-auto text-green-500 mb-3"
            />

            <h3 className="text-sm font-medium text-gray-900">
              You're all caught up!
            </h3>

            <p className="text-xs text-gray-500 mt-2">
              There are no pending assignments right now.
            </p>
          </div>
        ) : (
          <div className="divide-y divide-gray-100">
            {upcomingAssignments.map((assignment) => (
              <div
                key={assignment.id}
                className="px-5 py-4 flex flex-wrap items-center justify-between gap-3"
              >
                <div className="min-w-0">
                  <h3 className="text-sm font-medium text-gray-900">
                    {assignment.title}
                  </h3>

                  <p className="text-xs text-gray-500 mt-1 line-clamp-2">
                    {assignment.description}
                  </p>

                  <div className="flex items-center gap-1.5 mt-2 text-xs text-gray-500">
                    <CalendarDays size={13} />
                    Due: {formatDate(assignment.dueDate)}
                  </div>
                </div>

                <Link
                  to="/student/assignments"
                  className="text-xs text-[#7655A6] border border-gray-200 rounded-md px-3 py-2 hover:bg-gray-50 transition-colors"
                >
                  View assignment
                </Link>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
