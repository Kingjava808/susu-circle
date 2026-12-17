
import { useEffect, useState } from "react";
import { Routes, Route } from "react-router-dom";

import Navbar from "./Components/Navbar";
import Home from "./Pages/Home";
import Groups from "./Pages/Groups";
import GroupDetails from "./Pages/GroupDetails";
import NotFound from "./Pages/NotFound";
import CreateGroup from "./Pages/CreateGroup";

const STORAGE_KEY = "susu-circle-groups";

function App() {
  const [groups, setGroups] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [isLoaded, setIsLoaded] = useState(false);

  // Load groups from JSON and restore saved changes
  useEffect(() => {
    async function loadGroups() {
      try {
        const response = await fetch("/groups.json");

        if (!response.ok) {
          throw new Error("Unable to load savings groups.");
        }

        const initialGroups = await response.json();
        const savedGroups = localStorage.getItem(STORAGE_KEY);

        if (savedGroups) {
          const parsedGroups = JSON.parse(savedGroups);

          if (Array.isArray(parsedGroups)) {
            setGroups(parsedGroups);
          } else {
            setGroups(initialGroups);
          }
        } else {
          setGroups(initialGroups);
        }

        setError("");
      } catch (err) {
        const savedGroups = localStorage.getItem(STORAGE_KEY);

        if (savedGroups) {
          try {
            const parsedGroups = JSON.parse(savedGroups);

            if (Array.isArray(parsedGroups)) {
              setGroups(parsedGroups);
              setError("");
            } else {
              setError(err.message);
            }
          } catch {
            setError("Saved data could not be read.");
          }
        } else {
          setError(err.message);
        }
      } finally {
        setLoading(false);
        setIsLoaded(true);
      }
    }

    loadGroups();
  }, []);

  // Save changes whenever groups are updated
  useEffect(() => {
    if (isLoaded) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(groups));
    }
  }, [groups, isLoaded]);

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

  function createGroup(groupData) {
  const newGroup = {
    ...groupData,
    id:
      groups.length > 0
        ? Math.max(...groups.map((group) => Number(group.id))) + 1
        : 1,
    members: [],
    contributions: [],
  };

  setGroups((currentGroups) => [...currentGroups, newGroup]);

  return newGroup;
}

function recordContribution(groupId, contributionData) {
  setGroups((currentGroups) =>
    currentGroups.map((group) => {
      if (group.id !== groupId) return group;

      const contributions = group.contributions || [];

      const nextId =
        contributions.length > 0
          ? Math.max(...contributions.map((item) => Number(item.id))) + 1
          : 1;

      return {
        ...group,
        contributions: [
          ...contributions,
          {
            ...contributionData,
            id: nextId,
            memberId: Number(contributionData.memberId),
            amount: Number(contributionData.amount),
          },
        ],
      };
    })
  );
}

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-950 text-emerald-400">
        Loading your savings groups...
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center gap-4 bg-slate-950 text-white">
        <p className="text-red-400">{error}</p>
        <button
          onClick={() => window.location.reload()}
          className="rounded-lg bg-emerald-500 px-5 py-2 font-semibold text-slate-950"
        >
          Try Again
        </button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-950">
      <Navbar />

      <Routes>
        <Route
          path="/"
          element={<Home groups={groups} />}
        />

        <Route
          path="/groups"
          element={
            <Groups
              groups={groups}
              onTogglePayment={toggleMemberPayment}
              onAddMember={addMember}
              onRemoveMember={removeMember}
              onRecordContribution={recordContribution}
            />
          }
        />

        <Route
  path="/groups/:id"
  element={
    <GroupDetails
      groups={groups}
      onTogglePayment={toggleMemberPayment}
      onAddMember={addMember}
      onRemoveMember={removeMember}
      onRecordContribution={recordContribution}
    />
  }
/>

        <Route
           path="/groups/new"
           element={<CreateGroup onCreateGroup={createGroup} />}
        />

        <Route path="*" element={<NotFound />} />
      </Routes>

      <footer className="border-t border-slate-800 py-6 text-center text-sm text-slate-500">
        © 2026 Susu Circle. Save together. Grow together.
      </footer>
    </div>
  );
}

export default App;
