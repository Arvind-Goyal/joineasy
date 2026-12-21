
import { Link, useParams } from "react-router-dom";
import { ArrowLeft, ExternalLink, Users } from "lucide-react";

import { useAuth } from "../context/AuthContext";
import { useAssignments } from "../context/AssignmentContext";
import { mockUsers } from "../data/mockUsers";
import NotFoundPage from "../components/common/NotFoundPage";

export default function AdminAssignmentReview() {
  const { assignmentId } = useParams();
  const { user } = useAuth();
  const { assignments } = useAssignments();

  // Find assignment and verify ownership
  const assignment = assignments.find(
    (item) =>
      item.id === assignmentId &&
      item.createdBy === user.id
  );

  if (!assignment) {
    return (
      <NotFoundPage
        title="Assignment not found"
        message="This assignment does not exist or you do not have permission to review it."
        backTo="/admin/assignments"
        backLabel="Back to assignments"
      />
    );
  }

  // Get only students assigned to this assignment
  const assignedStudents = mockUsers.filter(
    (student) =>
      student.role === "student" &&
      Array.isArray(assignment.assignedTo) &&
      assignment.assignedTo.includes(student.id)
  );

  // Calculate submission statistics
  const submittedStudents = assignedStudents.filter(
    (student) =>
      assignment.submissions?.[student.id]?.status === "submitted"
  );

  const pendingStudents = assignedStudents.filter(
    (student) =>
      assignment.submissions?.[student.id]?.status !== "submitted"
  );

  const totalStudents = assignedStudents.length;
  const submittedCount = submittedStudents.length;
  const pendingCount = pendingStudents.length;

  const progress = totalStudents
    ? Math.round((submittedCount / totalStudents) * 100)
    : 0;

  const formatDate = (date) => {
    if (!date) return "Not available";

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
    <div className="max-w-6xl mx-auto">

      {/* Back navigation */}
      <Link
        to="/admin/assignments"
        className="inline-flex items-center gap-2 text-sm text-gray-500 hover:text-[#7655A6] mb-6"
      >
        <ArrowLeft size={16} />
        Back to assignments
      </Link>

      {/* Assignment heading */}
      <div className="flex flex-wrap justify-between items-start gap-4 mb-8">

        <div>
          <h1 className="text-2xl font-semibold tracking-tight">
            {assignment.title}
          </h1>

          <p className="text-sm text-gray-500 mt-2">
            Review student submissions and track class progress.
          </p>

          <p className="text-xs text-gray-500 mt-3">
            Due date: {formatDate(assignment.dueDate)}
          </p>
        </div>

        {assignment.driveLink && (
          <a
            href={assignment.driveLink}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-sm text-[#7655A6] border border-gray-200 px-3 py-2 rounded-md hover:bg-gray-50"
          >
            Open Drive link
            <ExternalLink size={15} />
          </a>
        )}

      </div>

      {/* Statistics */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">

        <StatCard
          label="Assigned students"
          value={totalStudents}
        />

        <StatCard
          label="Submitted"
          value={submittedCount}
        />

        <StatCard
          label="Not submitted"
          value={pendingCount}
        />

      </div>

      {/* Class progress */}
      <section className="bg-white border border-[#EAEAEA] rounded-md p-5 mb-6">

        <div className="flex justify-between items-center mb-3">

          <div>
            <h2 className="text-sm font-semibold">
              Class completion
            </h2>

            <p className="text-xs text-gray-500 mt-1">
              Submission progress for this assignment
            </p>
          </div>

          <span className="text-lg font-semibold text-[#7655A6]">
            {progress}%
          </span>

        </div>

        <div className="w-full bg-gray-100 rounded-full h-2 overflow-hidden">

          <div
            className="h-full bg-[#7655A6] rounded-full transition-all duration-300"
            style={{ width: `${progress}%` }}
          />

        </div>

        <p className="text-xs text-gray-500 mt-3">
          {submittedCount} of {totalStudents} students have submitted.
        </p>

      </section>

      {/* Student submission table */}
      <section className="bg-white border border-[#EAEAEA] rounded-md">

        <div className="px-5 py-4 border-b border-[#EAEAEA]">

          <h2 className="text-sm font-semibold">
            Student submissions
          </h2>

          <p className="text-xs text-gray-500 mt-1">
            Individual submission status
          </p>

        </div>

        {totalStudents === 0 ? (

          <div className="py-14 text-center">

            <Users
              size={28}
              className="mx-auto text-gray-400 mb-3"
            />

            <p className="text-sm font-medium">
              No students assigned
            </p>

            <p className="text-xs text-gray-500 mt-2">
              Edit this assignment to allocate students.
            </p>

          </div>

        ) : (

          <div className="overflow-x-auto">

            <table className="w-full text-left">

              <thead className="bg-gray-50 border-b border-gray-100">

                <tr>
                  <th className="px-5 py-3 text-xs font-medium text-gray-500">
                    Student
                  </th>

                  <th className="px-5 py-3 text-xs font-medium text-gray-500">
                    Student ID
                  </th>

                  <th className="px-5 py-3 text-xs font-medium text-gray-500">
                    Submission time
                  </th>

                  <th className="px-5 py-3 text-xs font-medium text-gray-500">
                    Status
                  </th>
                </tr>

              </thead>

              <tbody className="divide-y divide-gray-100">

                {assignedStudents.map((student) => {

                  const submission =
                    assignment.submissions?.[student.id];

                  const isSubmitted =
                    submission?.status === "submitted";

                  return (
                    <tr
                      key={student.id}
                      className="hover:bg-gray-50"
                    >

                      <td className="px-5 py-4">

                        <p className="text-sm font-medium">
                          {student.name}
                        </p>

                        <p className="text-xs text-gray-500 mt-1">
                          {student.email}
                        </p>

                      </td>

                      <td className="px-5 py-4 text-xs text-gray-500">
                        {student.id}
                      </td>

                      <td className="px-5 py-4 text-xs text-gray-500">
                        {isSubmitted
                          ? new Date(
                              submission.submittedAt
                            ).toLocaleString("en-IN")
                          : "—"}
                      </td>

                      <td className="px-5 py-4">

                        <span
                          className={`inline-flex px-2.5 py-1 rounded-full text-xs font-medium ${
                            isSubmitted
                              ? "bg-green-50 text-green-700"
                              : "bg-amber-50 text-amber-700"
                          }`}
                        >
                          {isSubmitted
                            ? "Submitted"
                            : "Not submitted"}
                        </span>

                      </td>

                    </tr>
                  );
                })}

              </tbody>

            </table>

          </div>

        )}

      </section>

    </div>
  );
}

function StatCard({ label, value }) {
  return (
    <div className="bg-white border border-[#EAEAEA] rounded-md p-5">

      <p className="text-sm text-gray-500">
        {label}
      </p>

      <h2 className="text-2xl font-semibold mt-2">
        {value}
      </h2>

    </div>
  );
}
