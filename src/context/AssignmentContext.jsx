
import {
  createContext,
  useContext,
  useEffect,
  useState,
} from "react";

const AssignmentContext = createContext(null);

const STORAGE_KEY = "joineazy_assignments";

export function AssignmentProvider({ children }) {
  const [assignments, setAssignments] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (!saved) return [];

      const parsed = JSON.parse(saved);
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      localStorage.removeItem(STORAGE_KEY);
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(assignments));
    } catch (error) {
      console.error("Could not save assignments:", error);
    }
  }, [assignments]);

  const createAssignment = (assignment) => {
    const newAssignment = {
      id: crypto.randomUUID(),
      ...assignment,
      submissions: {},
      createdAt: new Date().toISOString(),
    };

    setAssignments((prev) => [...prev, newAssignment]);
  };

  const updateAssignment = (id, updatedData) => {
    setAssignments((prev) =>
      prev.map((assignment) =>
        assignment.id === id
          ? { ...assignment, ...updatedData }
          : assignment
      )
    );
  };

  const deleteAssignment = (id) => {
    setAssignments((prev) =>
      prev.filter((assignment) => assignment.id !== id)
    );
    };
    
  
  const markSubmitted = (assignmentId, studentId) => {
  setAssignments((prev) =>
    prev.map((assignment) => {
      if (assignment.id !== assignmentId) {
        return assignment;
      }

      return {
        ...assignment,
        submissions: {
          ...assignment.submissions,
          [studentId]: {
            status: "submitted",
            submittedAt: new Date().toISOString(),
          },
        },
      };
    })
  );
};


  return (
    <AssignmentContext.Provider
      value={{
        assignments,
        createAssignment,
        updateAssignment,
        deleteAssignment,
        markSubmitted,
      }}
    >
      {children}
    </AssignmentContext.Provider>
  );
}

export function useAssignments() {
  const context = useContext(AssignmentContext);

  if (!context) {
    throw new Error(
      "useAssignments must be used inside AssignmentProvider"
    );
  }

  return context;
}
