import { useState } from "react";
import Header from "./components/Header";
import GroupList from "./components/GroupList";
import initialGroups from "./data/groups";

function App() {
  const [groups, setGroups] = useState(initialGroups);

  function toggleMemberPayment(groupId, memberId) {
    setGroups((currentGroups) =>
      currentGroups.map((group) => {
        if (group.id !== groupId) return group;

        return {
          ...group,
          members: group.members.map((member) =>
            member.id === memberId
              ? { ...member, paid: !member.paid }
              : member
          ),
        };
      })
    );
  }

function addMember(groupId, memberName, paidStatus) {
  if (!memberName || !memberName.trim()) return;

  setGroups((currentGroups) =>
    currentGroups.map((group) => {
      if (group.id !== groupId) return group;

      const nextId =
        group.members.length > 0
          ? Math.max(...group.members.map((member) => member.id)) + 1
          : 1;

      return {
        ...group,
        members: [
          ...group.members,
          {
            id: nextId,
            name: memberName.trim(),
            paid: paidStatus,
          },
        ],
      };
    })
  );
}

  function removeMember(groupId, memberId) {
    setGroups((currentGroups) =>
      currentGroups.map((group) =>
        group.id === groupId
          ? {
              ...group,
              members: group.members.filter(
                (member) => member.id !== memberId
              ),
            }
          : group
      )
    );
  }

  const totalGroups = groups.length;

  const totalMembers = groups.reduce(
    (total, group) => total + group.members.length,
    0
  );

  const totalPaid = groups.reduce(
    (total, group) =>
      total + group.members.filter((member) => member.paid).length,
    0
  );

  return (
    <div className="min-h-screen bg-slate-950">
      <Header />

      <main className="mx-auto max-w-7xl px-6 py-10">
        <section className="mb-10">
          <p className="mb-2 text-sm font-semibold uppercase tracking-widest text-emerald-400">
            Your savings dashboard
          </p>

          <h2 className="text-3xl font-bold text-white md:text-4xl">
            Manage Your Savings Groups
          </h2>

          <p className="mt-3 max-w-2xl text-slate-400">
            Keep track of your savings, monitor contributions, and grow
            financially together.
          </p>
        </section>

        <section className="mb-10 grid gap-4 sm:grid-cols-3">
          <div className="rounded-xl border border-slate-800 bg-slate-900 p-5">
            <p className="text-sm text-slate-400">Total Groups</p>
            <h3 className="mt-2 text-3xl font-bold text-white">
              {totalGroups}
            </h3>
          </div>

          <div className="rounded-xl border border-slate-800 bg-slate-900 p-5">
            <p className="text-sm text-slate-400">Total Members</p>
            <h3 className="mt-2 text-3xl font-bold text-white">
              {totalMembers}
            </h3>
          </div>

          <div className="rounded-xl border border-slate-800 bg-slate-900 p-5">
            <p className="text-sm text-slate-400">Members Paid</p>
            <h3 className="mt-2 text-3xl font-bold text-emerald-400">
              {totalPaid}
            </h3>
          </div>
        </section>

        <section>
          <div className="mb-6">
            <h3 className="text-xl font-bold text-white">Your Groups</h3>
            <p className="mt-1 text-sm text-slate-400">
              Overview of your savings circles and member contributions.
            </p>
          </div>

          <GroupList
            groups={groups}
            onTogglePayment={toggleMemberPayment}
            onAddMember={addMember}
            onRemoveMember={removeMember}
          />
        </section>
      </main>

      <footer className="border-t border-slate-800 py-6 text-center text-sm text-slate-500">
        © 2026 Susu Circle. Save together. Grow together.
      </footer>
    </div>
  );
}

export default App;
