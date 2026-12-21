
import { AlertTriangle } from "lucide-react";

export default function ConfirmationDialog({
  title,
  description,
  confirmText = "Confirm",
  onConfirm,
  onCancel,
}) {
  return (
    <div className="fixed inset-0 z-50 bg-black/40 flex items-center justify-center p-4">

      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="dialog-title"
        className="bg-white w-full max-w-md rounded-lg p-6"
      >
        <div className="flex items-start gap-3 mb-5">
          <div className="w-10 h-10 flex items-center justify-center bg-amber-50 rounded-full">
            <AlertTriangle size={20} className="text-amber-600" />
          </div>

          <div>
            <h2
              id="dialog-title"
              className="font-semibold text-lg"
            >
              {title}
            </h2>

            <p className="text-sm text-gray-500 mt-2">
              {description}
            </p>
          </div>
        </div>

        <div className="flex justify-end gap-3">
          <button
            onClick={onCancel}
            className="px-4 py-2 text-sm border border-gray-200 rounded-md hover:bg-gray-50"
          >
            Cancel
          </button>

          <button
            onClick={onConfirm}
            className="px-4 py-2 text-sm bg-[#7655A6] text-white rounded-md hover:bg-[#65458F]"
          >
            {confirmText}
          </button>
        </div>

      </div>
    </div>
  );
}
