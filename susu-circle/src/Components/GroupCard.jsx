
import MemberRow from "./MemberRow";

function GroupCard({ group }) {
  const paidCount = group.members.filter(
    (member) => member.paid
  ).length;

  return (
    <div className="rounded-2xl border border-slate-800 bg-slate-900 p-6 shadow-lg transition duration-300 hover:-translate-y-1 hover:border-emerald-500/50">
      <div className="mb-5 flex items-start justify-between">
        <div>
          <h3 className="text-xl font-bold text-white">
            {group.name}
          </h3>

          <p className="mt-1 text-sm text-slate-400">
            {group.frequency} contributions
          </p>
        </div>

        <span className="rounded-lg bg-emerald-500/10 px-3 py-2 text-xs font-semibold text-emerald-400">
          Active
        </span>
      </div>

      <div className="mb-6 rounded-xl bg-slate-800/70 p-4">
        <p className="text-sm text-slate-400">
          Contribution amount
        </p>

        <p className="mt-1 text-2xl font-bold text-white">
          GH₵{group.contributionAmount.toFixed(2)}
        </p>
      </div>

      <div className="mb-3 flex items-center justify-between">
        <h4 className="font-semibold text-white">
          Group Members
        </h4>

        <span className="text-xs text-slate-400">
          {paidCount}/{group.members.length} paid
        </span>
      </div>

      <div>
        {group.members.map((member) => (
          <MemberRow key={member.id} member={member} />
        ))}
      </div>

      <div className="mt-5 border-t border-slate-800 pt-4">
        <div className="mb-2 flex justify-between text-xs text-slate-400">
          <span>Contribution progress</span>
          <span>
            {Math.round((paidCount / group.members.length) * 100)}%
          </span>
        </div>

        <div className="h-2 overflow-hidden rounded-full bg-slate-700">
          <div
            className="h-full rounded-full bg-emerald-400"
            style={{
              width: `${(paidCount / group.members.length) * 100}%`,
            }}
          />
        </div>
      </div>
    </div>
  );
}

export default GroupCard;
