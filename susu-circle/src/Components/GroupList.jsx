import GroupCard from "./GroupCard";
import useGroups from "../Hooks/useGroups";

function GroupList() {
  const { groups } = useGroups();

  if (groups.length === 0) {
    return (
      <div className="rounded-2xl border border-dashed border-slate-700 bg-slate-900 p-12 text-center">
        <h3 className="text-lg font-semibold text-white">
          No savings groups yet
        </h3>
        <p className="mt-2 text-sm text-slate-400">
          Your savings groups will appear here when available.
        </p>
      </div>
    );
  }

  return (
    <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
      {groups.map((group) => (
        <GroupCard
          key={group.id}
          group={group}
        />
      ))}
    </div>
  );
}

export default GroupList;
