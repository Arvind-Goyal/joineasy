
import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import {
  ArrowLeft,
  CalendarDays,
  ExternalLink,
  CheckCircle2,
  Clock3,
  AlertCircle,
  ClipboardList,
} from "lucide-react";

import { useAuth } from "../context/AuthContext";
import { useAssignments } from "../context/AssignmentContext";
import ConfirmationDialog from "../components/common/ConfirmationDialog";

export default function StudentAssignmentDetails() {
  const { assignmentId } = useParams();

  const { user } = useAuth();
  const { assignments, markSubmitted } = useAssignments();

  const [showConfirmation, setShowConfirmation] = useState(false);

  // Find the selected assignment
  const assignment = assignments.find(
    (item) => item.id === assignmentId
  );

  // Check whether this assignment belongs to the student
  const isAssigned = assignment?.assignedTo?.includes(user.id);

  // Handle invalid or unauthorized assignment
  if (!assignment || !isAssigned) {
    return (
      <div className="max-w-3xl mx-auto py-16 text-center">
        <ClipboardList
          size={32}
          className="mx-auto text-gray-400 mb-4"
        />

        <h2 className="text-lg font-semibold text-gray-900">
          Assignment not found
        </h2>

        <p className="text-sm text-gray-500 mt-2">
          This assignment does not exist or is not assigned to you.
        </p>

        <Link
          to="/student/assignments"
          className="inline-flex items-center gap-2 mt-5 text-sm text-[#7655A6] hover:underline"
        >
          <ArrowLeft size={15} />
          Back to assignments
        </Link>
      </div>
    );
  }

  const submission = assignment.submissions?.[user.id];

  const isSubmitted = submission?.status === "submitted";

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const dueDate = assignment.dueDate
    ? new Date(`${assignment.dueDate}T00:00:00`)
    : null;

  const isOverdue =
    !isSubmitted && dueDate && dueDate < today;

  const status = isSubmitted
    ? "Submitted"
    : isOverdue
      ? "Overdue"
      : "Pending";

  const statusStyles = isSubmitted
    ? "bg-green-50 text-green-700 border-green-200"
    : isOverdue
      ? "bg-red-50 text-red-700 border-red-200"
      : "bg-amber-50 text-amber-700 border-amber-200";

  const formatDate = (date) => {
    if (!date) return "No due date specified";

    return new Date(`${date}T00:00:00`).toLocaleDateString(
      "en-IN",
      {
        day: "numeric",
        month: "long",
        year: "numeric",
      }
    );
  };

  const handleConfirmSubmission = () => {
    markSubmitted(assignment.id, user.id);
    setShowConfirmation(false);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">

      {/* Back Navigation */}
      <Link
        to="/student/assignments"
        className="inline-flex items-center gap-2 text-sm text-gray-500 hover:text-[#7655A6] transition-colors"
      >
        <ArrowLeft size={16} />
        Back to assignments
      </Link>

      {/* Assignment Header */}
      <section className="bg-white border border-[#EAEAEA] rounded-md p-4 sm:p-6">

        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <p className="text-xs font-medium text-gray-500 uppercase tracking-wide">
              Assignment details
            </p>

            <h1 className="text-2xl font-semibold text-gray-900 mt-2">
              {assignment.title}
            </h1>
          </div>

          <span
            className={`text-xs font-medium px-3 py-1.5 rounded-full border ${statusStyles}`}
          >
            {status}
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-7">

          {/* Due Date */}
          <div className="border border-gray-100 rounded-md p-4">
            <div className="flex items-center gap-2 text-gray-500">
              <CalendarDays size={16} />

              <span className="text-xs">
                Submission deadline
              </span>
            </div>

            <p
              className={`text-sm font-medium mt-2 ${
                isOverdue ? "text-red-600" : "text-gray-900"
              }`}
            >
              {formatDate(assignment.dueDate)}
            </p>
          </div>

          {/* Submission Status */}
          <div className="border border-gray-100 rounded-md p-4">
            <div className="flex items-center gap-2 text-gray-500">
              {isSubmitted ? (
                <CheckCircle2 size={16} />
              ) : isOverdue ? (
                <AlertCircle size={16} />
              ) : (
                <Clock3 size={16} />
              )}

              <span className="text-xs">
                Submission status
              </span>
            </div>

            <p className="text-sm font-medium text-gray-900 mt-2">
              {status}
            </p>
          </div>
        </div>
      </section>

      {/* Assignment Description */}
      <section className="bg-white border border-[#EAEAEA] rounded-md p-4 sm:p-6">
        <h2 className="text-sm font-semibold text-gray-900">
          Description and instructions
        </h2>

        <p className="text-sm text-gray-600 mt-4 leading-7 whitespace-pre-wrap">
          {assignment.description || "No description provided."}
        </p>
      </section>

      {/* External Submission */}
      <section className="bg-white border border-[#EAEAEA] rounded-md p-4 sm:p-6">
        <h2 className="text-sm font-semibold text-gray-900">
          External submission
        </h2>

        <p className="text-sm text-gray-500 mt-2 leading-relaxed">
          Complete your assignment and submit it using the external
          submission link provided by your instructor.
        </p>

        {assignment.driveLink ? (
          <a
            href={assignment.driveLink}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 mt-5 px-4 py-2.5 bg-[#7655A6] text-white text-sm rounded-md hover:bg-[#65458F] transition-colors"
          >
            Open submission link
            <ExternalLink size={15} />
          </a>
        ) : (
          <p className="text-xs text-amber-700 bg-amber-50 border border-amber-200 rounded-md p-3 mt-4">
            No external submission link has been provided yet.
            Please contact your instructor.
          </p>
        )}

        {!isSubmitted && (
          <div className="mt-6 pt-5 border-t border-gray-100">
            <p className="text-xs text-gray-500 mb-3">
              After submitting your work through the external link,
              return here and confirm your submission.
            </p>

            <button
              type="button"
              onClick={() => setShowConfirmation(true)}
              disabled={!assignment.driveLink}
              className="px-4 py-2.5 bg-[#7655A6] text-white text-sm rounded-md hover:bg-[#65458F] disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              I have submitted externally
            </button>
          </div>
        )}

        {isSubmitted && (
          <div className="mt-5 p-4 bg-green-50 border border-green-100 rounded-md">
            <div className="flex items-center gap-2 text-green-700">
              <CheckCircle2 size={17} />

              <span className="text-sm font-medium">
                Submission confirmation recorded
              </span>
            </div>

            {submission.submittedAt && (
              <p className="text-xs text-green-700 mt-2">
                Confirmed on:{" "}
                {new Date(submission.submittedAt).toLocaleString("en-IN")}
              </p>
            )}
          </div>
        )}
      </section>

      {/* Confirmation Dialog */}
      {showConfirmation && (
        <ConfirmationDialog
          title="Confirm external submission"
          message={`Have you completed and submitted "${assignment.title}" using the external submission link?`}
          confirmText="Yes, confirm submission"
          cancelText="Go back"
          onConfirm={handleConfirmSubmission}
          onCancel={() => setShowConfirmation(false)}
        />
      )}

    </div>
  );
}
