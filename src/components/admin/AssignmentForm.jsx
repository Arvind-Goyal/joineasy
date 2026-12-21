
import { useEffect, useState } from "react";
import { mockUsers } from "../../data/mockUsers";

const students = mockUsers.filter(
  (user) => user.role === "student"
);

const initialForm = {
  title: "",
  description: "",
  dueDate: "",
  driveLink: "",
  assignedTo: [],
};

export default function AssignmentForm({
  initialData,
  onSave,
  onCancel,
}) {
  const [form, setForm] = useState(initialForm);
  const [assignAll, setAssignAll] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    if (initialData) {
      setForm({
        title: initialData.title,
        description: initialData.description,
        dueDate: initialData.dueDate,
        driveLink: initialData.driveLink,
        assignedTo: initialData.assignedTo,
      });

      setAssignAll(
        initialData.assignedTo.length === students.length
      );
    } else {
      setForm(initialForm);
      setAssignAll(true);
    }
  }, [initialData]);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const toggleStudent = (studentId) => {
    setForm((prev) => ({
      ...prev,
      assignedTo: prev.assignedTo.includes(studentId)
        ? prev.assignedTo.filter((id) => id !== studentId)
        : [...prev.assignedTo, studentId],
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");

    if (!form.title.trim() || !form.description.trim() || !form.dueDate) {
      setError("Please fill in all required fields.");
      return;
    }

    if (!assignAll && form.assignedTo.length === 0) {
      setError("Select at least one student.");
      return;
    }

    if (form.driveLink) {
      try {
        const url = new URL(form.driveLink);

        if (!["http:", "https:"].includes(url.protocol)) {
          throw new Error();
        }
      } catch {
        setError("Please enter a valid Drive URL.");
        return;
      }
    }

    onSave({
      ...form,
      title: form.title.trim(),
      description: form.description.trim(),
      assignedTo: assignAll
        ? students.map((student) => student.id)
        : form.assignedTo,
    });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5">

      <div>
        <label className="block text-sm font-medium mb-2">
          Assignment title *
        </label>

        <input
          name="title"
          value={form.title}
          onChange={handleChange}
          placeholder="Enter assignment title"
          className="w-full border border-gray-200 rounded-md px-3 py-2.5 text-sm outline-none focus:border-[#7655A6]"
        />
      </div>

      <div>
        <label className="block text-sm font-medium mb-2">
          Description *
        </label>

        <textarea
          name="description"
          value={form.description}
          onChange={handleChange}
          rows={4}
          placeholder="Describe the assignment..."
          className="w-full border border-gray-200 rounded-md px-3 py-2.5 text-sm outline-none focus:border-[#7655A6] resize-y"
        />
      </div>

      <div>
        <label className="block text-sm font-medium mb-2">
          Due date *
        </label>

        <input
          type="date"
          name="dueDate"
          value={form.dueDate}
          min={!initialData ? new Date().toISOString().slice(0, 10) : undefined}
          onChange={handleChange}
          className="w-full border border-gray-200 rounded-md px-3 py-2.5 text-sm outline-none focus:border-[#7655A6]"
        />
      </div>

      <div>
        <label className="block text-sm font-medium mb-2">
          Google Drive link
        </label>

        <input
          type="url"
          name="driveLink"
          value={form.driveLink}
          onChange={handleChange}
          placeholder="https://drive.google.com/..."
          className="w-full border border-gray-200 rounded-md px-3 py-2.5 text-sm outline-none focus:border-[#7655A6]"
        />
        <p className="text-xs text-gray-400 mt-1">
          Students will use this link for external submission.
        </p>
      </div>

      <div>
        <label className="block text-sm font-medium mb-3">
          Assign to students *
        </label>

        <label className="flex items-center gap-2 text-sm mb-3 cursor-pointer">
          <input
            type="checkbox"
            checked={assignAll}
            onChange={(e) => setAssignAll(e.target.checked)}
            className="accent-[#7655A6]"
          />
          All students
        </label>

        {!assignAll && (
          <div className="border border-gray-200 rounded-md divide-y divide-gray-100">
            {students.map((student) => (
              <label
                key={student.id}
                className="flex items-center gap-3 px-3 py-3 text-sm cursor-pointer hover:bg-gray-50"
              >
                <input
                  type="checkbox"
                  checked={form.assignedTo.includes(student.id)}
                  onChange={() => toggleStudent(student.id)}
                  className="accent-[#7655A6]"
                />

                <span>{student.name}</span>
                <span className="ml-auto text-xs text-gray-400">
                  {student.id}
                </span>
              </label>
            ))}
          </div>
        )}
      </div>

      {error && (
        <p className="text-sm text-red-600" role="alert">
          {error}
        </p>
      )}

      <div className="flex justify-end gap-3 pt-3 border-t border-gray-100">
        <button
          type="button"
          onClick={onCancel}
          className="px-4 py-2 text-sm border border-gray-200 rounded-md hover:bg-gray-50"
        >
          Cancel
        </button>

        <button
          type="submit"
          className="px-5 py-2 text-sm text-white bg-[#7655A6] rounded-md hover:bg-[#65458F]"
        >
          {initialData ? "Save changes" : "Create assignment"}
        </button>
      </div>

    </form>
  );
}
