
import { useState } from "react";
import {
  Plus,
  Pencil,
  Trash2,
  ExternalLink,
  ClipboardList,
} from "lucide-react";
import { Link } from "react-router-dom";

import { useAuth } from "../context/AuthContext";
import { useAssignments } from "../context/AssignmentContext";
import AssignmentForm from "../components/admin/AssignmentForm";

export default function AdminAssignments() {
  const { user } = useAuth();

  const {
    assignments,
    createAssignment,
    updateAssignment,
    deleteAssignment,
  } = useAssignments();

  const [showForm, setShowForm] = useState(false);
  const [editingAssignment, setEditingAssignment] = useState(null);

  // Show only assignments created by the logged-in staff member
  const myAssignments = assignments.filter(
    (assignment) => assignment.createdBy === user.id
  );

  // Save new or updated assignment
  const handleSave = (data) => {
    if (editingAssignment) {
      updateAssignment(editingAssignment.id, data);
    } else {
      createAssignment({
        ...data,
        createdBy: user.id,
      });
    }

    closeForm();
  };

  // Open edit form
  const handleEdit = (assignment) => {
    setEditingAssignment(assignment);
    setShowForm(true);
  };

  // Delete assignment
  const handleDelete = (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this assignment?"
    );

    if (confirmed) {
      deleteAssignment(id);
    }
  };

  // Close modal and reset form
  const closeForm = () => {
    setShowForm(false);
    setEditingAssignment(null);
  };

  return (
    <div className="max-w-6xl mx-auto">

      {/* Page Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">
            Assignments
          </h1>

          <p className="text-sm text-gray-500 mt-2">
            Create and manage assignments for your students.
          </p>
        </div>

        <button
          onClick={() => {
            setEditingAssignment(null);
            setShowForm(true);
          }}
          className="flex items-center gap-2 bg-[#7655A6] text-white px-4 py-2.5 rounded-md text-sm hover:bg-[#65458F] transition-colors"
        >
          <Plus size={17} />
          Create assignment
        </button>
      </div>

      {/* Assignment List */}
      <div className="border border-[#EAEAEA] bg-white rounded-md">

        {/* List Header */}
        <div className="px-5 py-4 border-b border-[#EAEAEA]">
          <h2 className="font-medium text-sm">
            Your assignments
          </h2>

          <p className="text-xs text-gray-500 mt-1">
            {myAssignments.length} assignment(s) created by you
          </p>
        </div>

        {/* Empty State or Assignment Items */}
        {myAssignments.length === 0 ? (
          <div className="py-16 px-5 text-center">
            <ClipboardList
              size={30}
              strokeWidth={1.5}
              className="mx-auto text-gray-400 mb-3"
            />

            <h3 className="text-sm font-medium">
              No assignments yet
            </h3>

            <p className="text-xs text-gray-500 mt-2">
              Create your first assignment to get started.
            </p>
          </div>
        ) : (
          <div className="divide-y divide-gray-100">
            {myAssignments.map((assignment) => (
              <div
                key={assignment.id}
                className="px-5 py-4 flex flex-wrap items-center justify-between gap-4"
              >

                {/* Assignment Information */}
                <div className="min-w-0 flex-1">
                  <h3 className="text-sm font-medium">
                    {assignment.title}
                  </h3>

                  <p className="text-xs text-gray-500 mt-1">
                    {assignment.description}
                  </p>

                  <div className="flex flex-wrap items-center gap-4 mt-3">
                    <span className="text-xs text-gray-500">
                      Due: {assignment.dueDate}
                    </span>

                    <span className="text-xs text-gray-500">
                      {assignment.assignedTo.length} student(s)
                    </span>

                    {assignment.driveLink && (
                      <a
                        href={assignment.driveLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-xs text-[#7655A6] flex items-center gap-1 hover:underline"
                      >
                        Drive link
                        <ExternalLink size={12} />
                      </a>
                    )}
                  </div>
                </div>

                {/* Assignment Actions */}
                <div className="flex items-center flex-wrap gap-2">

                  {/* View Submissions */}
                  <Link
                    to={`/admin/assignments/${assignment.id}`}
                    className="text-xs text-[#7655A6] px-3 py-2 border border-gray-200 rounded-md hover:bg-gray-50 transition-colors"
                  >
                    View submissions
                  </Link>

                  {/* Edit */}
                  <button
                    onClick={() => handleEdit(assignment)}
                    aria-label="Edit assignment"
                    title="Edit assignment"
                    className="p-2 text-gray-500 hover:text-[#7655A6] hover:bg-gray-50 rounded-md"
                  >
                    <Pencil size={16} />
                  </button>

                  {/* Delete */}
                  <button
                    onClick={() => handleDelete(assignment.id)}
                    aria-label="Delete assignment"
                    title="Delete assignment"
                    className="p-2 text-gray-500 hover:text-red-600 hover:bg-gray-50 rounded-md"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Create / Edit Modal */}
      {showForm && (
        <div className="fixed inset-0 z-50 bg-black/40 flex items-center justify-center p-4">
          <div className="bg-white w-full max-w-xl max-h-[90vh] overflow-y-auto rounded-lg p-4 sm:p-6">

            <div className="mb-6">
              <h2 className="text-lg font-semibold">
                {editingAssignment
                  ? "Edit assignment"
                  : "Create assignment"}
              </h2>

              <p className="text-sm text-gray-500 mt-1">
                Enter the assignment details below.
              </p>
            </div>

            <AssignmentForm
              initialData={editingAssignment}
              onSave={handleSave}
              onCancel={closeForm}
            />

          </div>
        </div>
      )}
    </div>
  );
}
