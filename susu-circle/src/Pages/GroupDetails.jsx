import { Link, useParams } from "react-router-dom";
import GroupCard from "../Components/GroupCard";
import RecordContribution from "./RecordContribution";

function GroupDetails({
  groups,
  onTogglePayment,
  onAddMember,
  onRemoveMember,
  onRecordContribution,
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
        Back to Groups
      </Link>

      <GroupCard
        group={group}
        onTogglePayment={onTogglePayment}
        onAddMember={onAddMember}
        onRemoveMember={onRemoveMember}
      />

      <RecordContribution
        members={group.members}
        onRecordContribution={(contributionData) =>
          onRecordContribution(group.id, contributionData)
        }
      />
    </main>
  );
}

export default GroupDetails;
