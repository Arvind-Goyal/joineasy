
import { useState } from "react";
import {
  Search,
  ClipboardList,
  CalendarDays,
  ExternalLink,
  CheckCircle2,
  Clock3,
  AlertCircle,
} from "lucide-react";
import { Link } from "react-router-dom";

import { useAuth } from "../context/AuthContext";
import { useAssignments } from "../context/AssignmentContext";
import ConfirmationDialog from "../components/common/ConfirmationDialog";

export default function StudentAssignments() {
  const { user } = useAuth();
  const { assignments, markSubmitted } = useAssignments();

  const [search, setSearch] = useState("");
  const [activeFilter, setActiveFilter] = useState("all");
  const [selectedAssignment, setSelectedAssignment] = useState(null);

  // Get assignments assigned to the logged-in student
  const myAssignments = assignments.filter((assignment) =>
    assignment.assignedTo?.includes(user.id)
  );

  // Get today's date without time
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  // Determine assignment status
  const getStatus = (assignment) => {
    const isSubmitted =
      assignment.submissions?.[user.id]?.status === "submitted";

    if (isSubmitted) return "submitted";

    if (
      assignment.dueDate &&
      new Date(`${assignment.dueDate}T00:00:00`) < today
    ) {
      return "overdue";
    }

    return "pending";
  };

  // Filter assignments based on search and selected status
  const filteredAssignments = myAssignments.filter((assignment) => {
    const matchesSearch =
      assignment.title
        ?.toLowerCase()
        .includes(search.toLowerCase()) ||
      assignment.description
        ?.toLowerCase()
        .includes(search.toLowerCase());

    const status = getStatus(assignment);

    const matchesFilter =
      activeFilter === "all" || status === activeFilter;

    return matchesSearch && matchesFilter;
  });

  // Calculate assignment counts
  const counts = {
    all: myAssignments.length,

    pending: myAssignments.filter(
      (assignment) => getStatus(assignment) === "pending"
    ).length,

    overdue: myAssignments.filter(
      (assignment) => getStatus(assignment) === "overdue"
    ).length,

    submitted: myAssignments.filter(
      (assignment) => getStatus(assignment) === "submitted"
    ).length,
  };

  const filters = [
    { label: "All", value: "all" },
    { label: "Pending", value: "pending" },
    { label: "Overdue", value: "overdue" },
    { label: "Submitted", value: "submitted" },
  ];

  // Status badge styles
  const statusStyles = {
    pending: "bg-amber-50 text-amber-700 border-amber-200",
    overdue: "bg-red-50 text-red-700 border-red-200",
    submitted: "bg-green-50 text-green-700 border-green-200",
  };

  const statusLabels = {
    pending: "Pending",
    overdue: "Overdue",
    submitted: "Submitted",
  };

  // Format due date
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

  // Confirm external submission
  const handleConfirmSubmission = () => {
    if (!selectedAssignment) return;

    markSubmitted(selectedAssignment.id, user.id);
    setSelectedAssignment(null);
  };

  return (
    <div className="max-w-6xl mx-auto space-y-6">

      {/* Page Header */}
      <div>
        <h1 className="text-2xl font-semibold tracking-tight text-gray-900">
          My Assignments
        </h1>

        <p className="text-sm text-gray-500 mt-2">
          View your assignments and track your submission status.
        </p>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {[
          {
            label: "Total",
            value: counts.all,
            icon: ClipboardList,
            color: "text-[#7655A6]",
          },
          {
            label: "Pending",
            value: counts.pending,
            icon: Clock3,
            color: "text-amber-600",
          },
          {
            label: "Overdue",
            value: counts.overdue,
            icon: AlertCircle,
            color: "text-red-600",
          },
          {
            label: "Submitted",
            value: counts.submitted,
            icon: CheckCircle2,
            color: "text-green-600",
          },
        ].map((stat) => {
          const Icon = stat.icon;

          return (
            <div
              key={stat.label}
              className="bg-white border border-[#EAEAEA] rounded-md p-4"
            >
              <div className="flex items-center justify-between">
                <span className="text-xs text-gray-500">
                  {stat.label}
                </span>

                <Icon size={17} className={stat.color} />
              </div>

              <p className="text-xl font-semibold mt-3">
                {stat.value}
              </p>
            </div>
          );
        })}
      </div>

      {/* Search and Filters */}
      <div className="bg-white border border-[#EAEAEA] rounded-md p-4 space-y-4">

        {/* Search */}
        <div className="relative">
          <Search
            size={17}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
          />

          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search assignments..."
            className="w-full border border-gray-200 rounded-md pl-10 pr-3 py-2.5 text-sm outline-none focus:border-[#7655A6]"
          />
        </div>

        {/* Filters */}
        <div className="flex flex-wrap gap-2">
          {filters.map((filter) => (
            <button
              key={filter.value}
              onClick={() => setActiveFilter(filter.value)}
              className={`px-3 py-2 rounded-md text-xs font-medium transition-colors ${
                activeFilter === filter.value
                  ? "bg-[#7655A6] text-white"
                  : "bg-gray-50 text-gray-600 hover:bg-gray-100"
              }`}
            >
              {filter.label}
              <span className="ml-1.5">
                {counts[filter.value]}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Assignment List */}
      <div className="space-y-3">

        {filteredAssignments.length === 0 ? (
          <div className="bg-white border border-[#EAEAEA] rounded-md py-16 px-5 text-center">
            <ClipboardList
              size={30}
              className="mx-auto text-gray-400 mb-3"
            />

            <h3 className="text-sm font-medium text-gray-900">
              No assignments found
            </h3>

            <p className="text-xs text-gray-500 mt-2">
              Try changing your search or filter.
            </p>
          </div>
        ) : (
          filteredAssignments.map((assignment) => {
            const status = getStatus(assignment);
            const isSubmitted = status === "submitted";

            return (
              <div
                key={assignment.id}
                className="bg-white border border-[#EAEAEA] rounded-md p-5"
              >
                <div className="flex flex-wrap items-start justify-between gap-4">

                  {/* Assignment Information */}
                  <div className="flex-1 min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <Link
                            to={`/student/assignments/${assignment.id}`}
                            className="text-sm font-semibold text-gray-900 hover:text-[#7655A6] transition-colors"
                            >
                            {assignment.title}
                        </Link>

                      <span
                        className={`text-[11px] px-2 py-1 rounded-full border font-medium ${
                          statusStyles[status]
                        }`}
                      >
                        {statusLabels[status]}
                      </span>
                    </div>

                    <p className="text-sm text-gray-500 mt-2 leading-relaxed">
                      {assignment.description}
                    </p>

                    {/* Due Date and External Submission Link */}
                    <div className="flex flex-wrap items-center gap-4 mt-4">

                      <div
                        className={`flex items-center gap-1.5 text-xs ${
                          status === "overdue"
                            ? "text-red-600"
                            : "text-gray-500"
                        }`}
                      >
                        <CalendarDays size={14} />
                        Due: {formatDate(assignment.dueDate)}
                      </div>

                      {assignment.driveLink && (
                        <a
                          href={assignment.driveLink}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center gap-1.5 text-xs text-[#7655A6] hover:underline"
                        >
                          External submission link
                          <ExternalLink size={13} />
                        </a>
                      )}
                    </div>
                  </div>

                  {/* Submission Action */}
                  <div className="shrink-0">
                    {isSubmitted ? (
                      <div className="flex items-center gap-1.5 text-xs text-green-700 font-medium">
                        <CheckCircle2 size={16} />
                        Submission confirmation recorded
                      </div>
                    ) : (
                      <button
                        onClick={() =>
                          setSelectedAssignment(assignment)
                        }
                        className="bg-[#7655A6] text-white px-4 py-2.5 rounded-md text-xs font-medium hover:bg-[#65458F] transition-colors"
                      >
                        I have submitted externally
                      </button>
                    )}
                  </div>
                </div>

                {/* Submission Date */}
                {isSubmitted && (
                  <div className="mt-4 pt-3 border-t border-gray-100">
                    <p className="text-xs text-gray-500">
                      Confirmation recorded on:{" "}
                      {assignment.submissions?.[user.id]?.submittedAt
                        ? new Date(
                            assignment.submissions[user.id].submittedAt
                          ).toLocaleString("en-IN")
                        : "Date unavailable"}
                    </p>
                  </div>
                )}
              </div>
            );
          })
        )}
      </div>

      {/* External Submission Confirmation */}
      {selectedAssignment && (
        <ConfirmationDialog
          title="Confirm external submission"
          message={`Have you completed and submitted "${selectedAssignment.title}" using the external submission link?`}
          confirmText="Yes, confirm submission"
          cancelText="Go back"
          onConfirm={handleConfirmSubmission}
          onCancel={() => setSelectedAssignment(null)}
        />
      )}

    </div>
  );
}
