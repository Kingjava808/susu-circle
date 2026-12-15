function MemberRow({ member, onToggle, onRemove }) {
  return (
    <div className="flex items-center justify-between gap-2 border-b border-slate-800 py-3 last:border-0">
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
  onClick={onToggle}
  className="rounded-md bg-emerald-500/10 px-2 py-1 text-xs font-semibold text-emerald-400"
>
  {member.paid ? "Mark Pending" : "Mark Paid"}
</button>

        <button
          onClick={onRemove}
          className="rounded-md bg-red-500/10 px-2 py-1 text-xs font-semibold text-red-400 transition hover:bg-red-500/20"
        >
          Remove
        </button>
      </div>
    </div>
  );
}

export default MemberRow;
