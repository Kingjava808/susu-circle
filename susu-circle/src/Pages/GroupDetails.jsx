
import { Link, useParams } from "react-router-dom";
import GroupCard from "../Components/GroupCard";

function GroupDetails({
  groups,
  onTogglePayment,
  onAddMember,
  onRemoveMember,
}) {
  const { id } = useParams();

  const group = groups.find(
    (item) => String(item.id) === id
  );

  if (!group) {
    return (
      <main className="mx-auto max-w-7xl px-6 py-10">
        <h2 className="text-2xl font-bold text-white">
          Savings group not found
        </h2>

        <Link
          to="/groups"
          className="mt-4 inline-block text-emerald-400 hover:text-emerald-300"
        >
          Back to Groups
        </Link>
      </main>
    );
  }

  return (
    <main className="mx-auto max-w-7xl px-6 py-10">
      <Link
        to="/groups"
        className="mb-6 inline-block text-sm text-emerald-400 hover:text-emerald-300"
      >
        ← Back to Groups
      </Link>

      <section className="mb-8">
        <p className="mb-2 text-sm font-semibold uppercase tracking-widest text-emerald-400">
          Group details
        </p>

        <h2 className="text-3xl font-bold text-white md:text-4xl">
          {group.name}
        </h2>

        <p className="mt-3 text-slate-400">
          View members, track contributions, and manage this savings group.
        </p>
      </section>

      <div className="max-w-2xl">
        <GroupCard
          group={group}
          onTogglePayment={onTogglePayment}
          onAddMember={onAddMember}
          onRemoveMember={onRemoveMember}
        />
      </div>
    </main>
  );
}

export default GroupDetails;
