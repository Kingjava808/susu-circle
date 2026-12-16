
import GroupList from "../Components/GroupList";

function Groups({
  groups,
  onTogglePayment,
  onAddMember,
  onRemoveMember,
}) {
  return (
    <main className="mx-auto max-w-7xl px-6 py-10">
      <section className="mb-10">
        <p className="mb-2 text-sm font-semibold uppercase tracking-widest text-emerald-400">
          Manage your savings
        </p>

        <h2 className="text-3xl font-bold text-white md:text-4xl">
          All Savings Groups
        </h2>

        <p className="mt-3 max-w-2xl text-slate-400">
          View your savings circles, track member contributions, and
          manage payments.
        </p>
      </section>

      <GroupList
        groups={groups}
        onTogglePayment={onTogglePayment}
        onAddMember={onAddMember}
        onRemoveMember={onRemoveMember}
      />
    </main>
  );
}

export default Groups;
