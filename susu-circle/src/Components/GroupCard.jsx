import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import MemberRow from "./MemberRow";
import useGroups from "../Hooks/useGroups";

function GroupCard({ group }) {
  const navigate = useNavigate();

  const [showForm, setShowForm] = useState(false);
  const [memberName, setMemberName] = useState("");
  const [paidStatus, setPaidStatus] = useState("pending");
  const [message, setMessage] = useState("");
  const [deleting, setDeleting] = useState(false);

  const {
    toggleMemberPayment,
    addMember,
    removeMember,
    removeGroup,
    saving,
    actionError,
    clearActionError,
  } = useGroups();

  const contributions = group.contributions || [];
  const members = group.members || [];

  const memberTotals = members.map((member) => {
    const memberContributions = contributions
      .filter(
        (contribution) =>
          Number(contribution.memberId) === Number(member.id)
      )
      .reduce(
        (total, contribution) => total + Number(contribution.amount),
        0
      );

    return {
      member,
      contributed: memberContributions,
      countedPaid:
        member.paid ||
        memberContributions >= Number(group.contributionAmount),
    };
  });

  const paidCount = memberTotals.filter(
    (item) => item.countedPaid
  ).length;

  const totalCollected = memberTotals.reduce(
    (total, item) =>
      total +
      Math.max(
        item.contributed,
        item.member.paid ? Number(group.contributionAmount) : 0
      ),
    0
  );

  const totalDue = Math.max(
    0,
    members.length * Number(group.contributionAmount) - totalCollected
  );

  const progress =
    members.length === 0
      ? 0
      : Math.round((paidCount / members.length) * 100);

  async function handleAddMember(event) {
    event.preventDefault();
    clearActionError();

    if (!memberName.trim()) return;

    try {
      await addMember(
        group.id,
        memberName.trim(),
        paidStatus === "paid"
      );

      setMemberName("");
      setPaidStatus("pending");
      setShowForm(false);
      setMessage("Member added successfully!");
    } catch {
      setMessage("");
    }
  }

  async function handleRemoveGroup() {
    if (deleting || saving) return;

    clearActionError();
    const confirmed = window.confirm(
      `Are you sure you want to delete "${group.name}" and all its records?`
    );

    if (!confirmed) return;

    setDeleting(true);

    try {
      await removeGroup(group.id);
      navigate("/groups");
    } catch {
      // The context displays the server error.
    } finally {
      setDeleting(false);
    }
  }

  return (
    <div className="rounded-2xl border border-slate-800 bg-slate-900 p-6 shadow-lg transition duration-300 hover:border-emerald-500/50">
      <div className="mb-5 flex items-start justify-between">
        <div>
          <Link
            to={`/groups/${group.id}`}
            className="text-xl font-bold text-white transition hover:text-emerald-400"
          >
            {group.name}
          </Link>

          <p className="mt-1 text-sm text-slate-400">
            {group.frequency} contributions
          </p>
        </div>

        <span className="rounded-lg bg-emerald-500/10 px-3 py-2 text-xs font-semibold text-emerald-400">
          Active
        </span>
      </div>

      <div className="mb-5 rounded-xl bg-slate-800/70 p-4">
        <p className="text-sm text-slate-400">
          Contribution per member
        </p>
        <p className="mt-1 text-2xl font-bold text-white">
          GH₵{Number(group.contributionAmount).toFixed(2)}
        </p>
      </div>

      <div className="mb-5 grid grid-cols-2 gap-3">
        <div className="rounded-xl border border-emerald-500/20 bg-emerald-500/5 p-3">
          <p className="text-xs text-slate-400">Total collected</p>
          <p className="mt-1 font-bold text-emerald-400">
            GH₵{totalCollected.toFixed(2)}
          </p>
        </div>

        <div className="rounded-xl border border-amber-500/20 bg-amber-500/5 p-3">
          <p className="text-xs text-slate-400">Still due</p>
          <p className="mt-1 font-bold text-amber-400">
            GH₵{totalDue.toFixed(2)}
          </p>
        </div>
      </div>

      <div className="mb-3 flex items-center justify-between">
        <h4 className="font-semibold text-white">Group Members</h4>
        <span className="text-xs text-slate-400">
          {paidCount} of {members.length} members paid
        </span>
      </div>

      <div>
        {members.length === 0 ? (
          <p className="py-4 text-center text-sm text-slate-500">
            No members in this group yet.
          </p>
        ) : (
          members.map((member) => (
            <MemberRow
              key={member.id}
              member={member}
              onToggle={() => toggleMemberPayment(group.id, member.id)}
              onRemove={() => removeMember(group.id, member.id)}
              onActionStart={() => setMessage("")}
              onRemoveSuccess={() =>
                setMessage("Member removed successfully!")
              }
              clearActionError={clearActionError}
            />
          ))
        )}
      </div>

      <button
        type="button"
        onClick={() => setShowForm(!showForm)}
        className="mt-4 w-full rounded-lg bg-emerald-500 px-4 py-2 text-sm font-bold text-slate-950 transition hover:bg-emerald-400"
      >
        {showForm ? "Cancel" : "Add Member"}
      </button>

      {showForm && (
        <form
          onSubmit={handleAddMember}
          className="mt-4 space-y-3 rounded-xl border border-slate-700 bg-slate-800/50 p-4"
        >
          <div>
            <label className="mb-1 block text-sm text-slate-300">
              Member Name
            </label>

            <input
              type="text"
              value={memberName}
              onChange={(event) => setMemberName(event.target.value)}
              placeholder="Enter member's name"
              required
              className="w-full rounded-lg border border-slate-700 bg-slate-900 px-3 py-2 text-sm text-white outline-none focus:border-emerald-400"
            />
          </div>

          <div>
            <label className="mb-1 block text-sm text-slate-300">
              Payment Status
            </label>

            <select
              value={paidStatus}
              onChange={(event) => setPaidStatus(event.target.value)}
              className="w-full rounded-lg border border-slate-700 bg-slate-900 px-3 py-2 text-sm text-white outline-none focus:border-emerald-400"
            >
              <option value="pending">Pending</option>
              <option value="paid">Paid</option>
            </select>
          </div>

          <button
            type="submit"
            disabled={saving}
            className="w-full rounded-lg bg-emerald-500 px-4 py-2 text-sm font-bold text-slate-950 transition hover:bg-emerald-400 disabled:opacity-50"
          >
            {saving ? "Saving..." : "Save Member"}
          </button>
        </form>
      )}

      {message && (
        <p className="mt-3 text-sm text-emerald-400">{message}</p>
      )}

      {actionError && (
        <p className="mt-3 text-sm text-red-400">{actionError}</p>
      )}

      <div className="mt-5 border-t border-slate-800 pt-4">
        <div className="mb-2 flex justify-between text-xs text-slate-400">
          <span>Contribution progress</span>
          <span>{progress}%</span>
        </div>

        <div className="h-2 overflow-hidden rounded-full bg-slate-700">
          <div
            className="h-full rounded-full bg-emerald-400 transition-all duration-300"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      <button
        type="button"
        onClick={handleRemoveGroup}
        disabled={saving || deleting}
        className="mt-5 w-full rounded-lg border border-red-500/40 px-4 py-2 text-sm font-semibold text-red-400 transition hover:bg-red-500/10 disabled:opacity-50"
      >
        {deleting ? "Deleting..." : "Delete Group"}
      </button>
    </div>
  );
}

export default GroupCard;
