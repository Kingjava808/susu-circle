import { useState } from "react";

function MemberRow({
  member,
  onToggle,
  onRemove,
  onActionStart,
  onRemoveSuccess,
  clearActionError,
}) {
  const [pendingAction, setPendingAction] = useState("");
  const [feedback, setFeedback] = useState(null);

  async function runAction(action, actionName, successMessage) {
    onActionStart();
    clearActionError();
    setFeedback(null);
    setPendingAction(actionName);

    try {
      await action();

      if (actionName === "remove") {
        onRemoveSuccess();
      } else {
        setFeedback({ type: "success", message: successMessage });
      }
    } catch (error) {
      clearActionError();
      setFeedback({
        type: "error",
        message:
          error instanceof Error
            ? error.message
            : "Unable to complete the member action.",
      });
    } finally {
      setPendingAction("");
    }
  }

  return (
    <div className="border-b border-slate-800 py-3 last:border-0">
      <div className="flex items-center justify-between gap-2">
        <div className="flex min-w-0 items-center gap-3">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-slate-700 text-sm font-semibold text-white">
            {member.name?.charAt(0) || "?"}
          </div>

          <div className="min-w-0">
            <span className="block truncate text-sm font-medium text-slate-200">
              {member.name || "Unnamed Member"}
            </span>

            <span
              className={`text-xs font-semibold ${
                member.paid ? "text-emerald-400" : "text-amber-400"
              }`}
            >
              {member.paid ? "Paid" : "Pending"}
            </span>
          </div>
        </div>

        <div className="flex shrink-0 items-center gap-2">
          <button
            type="button"
            onClick={() =>
              runAction(
                onToggle,
                "toggle",
                "Payment status updated successfully."
              )
            }
            disabled={Boolean(pendingAction)}
            className="rounded-md bg-emerald-500/10 px-2 py-1 text-xs font-semibold text-emerald-400 disabled:cursor-not-allowed disabled:opacity-50"
          >
            {pendingAction === "toggle"
              ? "Updating..."
              : member.paid
                ? "Mark Pending"
                : "Mark Paid"}
          </button>

          <button
            type="button"
            onClick={() =>
              runAction(onRemove, "remove", "Member removed successfully.")
            }
            disabled={Boolean(pendingAction)}
            className="rounded-md bg-red-500/10 px-2 py-1 text-xs font-semibold text-red-400 transition hover:bg-red-500/20 disabled:cursor-not-allowed disabled:opacity-50"
          >
            {pendingAction === "remove" ? "Removing..." : "Remove"}
          </button>
        </div>
      </div>

      {feedback && (
        <p
          role={feedback.type === "error" ? "alert" : "status"}
          className={`mt-2 text-xs ${
            feedback.type === "error" ? "text-red-400" : "text-emerald-400"
          }`}
        >
          {feedback.message}
        </p>
      )}
    </div>
  );
}

export default MemberRow;
