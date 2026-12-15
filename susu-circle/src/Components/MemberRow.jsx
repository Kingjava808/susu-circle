
function MemberRow({ member }) {
  return (
    <div className="flex items-center justify-between border-b border-slate-800 py-3 last:border-0">
      <div className="flex items-center gap-3">
        <div className="flex h-9 w-9 items-center justify-center rounded-full bg-slate-700 text-sm font-semibold text-white">
          {member.name.charAt(0)}
        </div>

        <span className="text-sm font-medium text-slate-200">
          {member.name}
        </span>
      </div>

      {member.paid ? (
        <span className="rounded-full bg-emerald-500/10 px-3 py-1 text-xs font-semibold text-emerald-400">
          Paid
        </span>
      ) : (
        <span className="rounded-full bg-amber-500/10 px-3 py-1 text-xs font-semibold text-amber-400">
          Pending
        </span>
      )}
    </div>
  );
}

export default MemberRow;
