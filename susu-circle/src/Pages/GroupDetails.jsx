import { Link, useParams } from "react-router-dom";
import GroupCard from "../Components/GroupCard";
import useGroups from "../Hooks/useGroups";
import RecordContribution from "./RecordContribution";

function GroupDetails() {
  const { id } = useParams();
  const { groups, loading, error, retry, initialized } = useGroups();

  const group = groups.find(
    (item) => String(item.id) === String(id)
  );

  if (loading && !initialized) {
    return (
      <main className="mx-auto max-w-7xl px-6 py-10">
        <p className="text-slate-400">Loading savings group...</p>
      </main>
    );
  }

  if (error && !initialized) {
    return (
      <main className="mx-auto max-w-7xl px-6 py-10">
        <p className="text-red-400">{error}</p>

        <button
          type="button"
          onClick={retry}
          className="mt-4 rounded-lg bg-emerald-500 px-5 py-2 font-semibold text-slate-950"
        >
          Try Again
        </button>
      </main>
    );
  }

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
        Back to Groups
      </Link>

      <GroupCard group={group} />

      <RecordContribution groupId={group.id} />
    </main>
  );
}

export default GroupDetails;
