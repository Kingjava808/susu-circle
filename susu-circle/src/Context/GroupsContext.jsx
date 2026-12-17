import { createContext, useEffect } from "react";
import useFetch from "../Hooks/useFetch";
import useLocalStorage from "../Hooks/useLocalStorage";

const STORAGE_KEY = "susu-circle-groups";

// eslint-disable-next-line react-refresh/only-export-components
export const GroupsContext = createContext(null);

export function GroupsProvider({ children }) {
  const [savedGroups, setSavedGroups] = useLocalStorage(
    STORAGE_KEY,
    undefined
  );
  const {
    data: starterGroups,
    loading,
    error,
    refetch,
  } = useFetch("/groups.json", !Array.isArray(savedGroups));

  useEffect(() => {
    if (
      Array.isArray(savedGroups) ||
      loading ||
      error ||
      !Array.isArray(starterGroups)
    ) {
      return;
    }

    setSavedGroups((currentGroups) =>
      Array.isArray(currentGroups) ? currentGroups : starterGroups
    );
  }, [savedGroups, starterGroups, loading, error, setSavedGroups]);

  const groups = Array.isArray(savedGroups)
    ? savedGroups
    : Array.isArray(starterGroups)
      ? starterGroups
      : [];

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

    setSavedGroups((currentGroups) => [
      ...(Array.isArray(currentGroups) ? currentGroups : groups),
      newGroup,
    ]);

    return newGroup;
  }

  function toggleMemberPayment(groupId, memberId) {
    setSavedGroups((currentGroups) =>
      (Array.isArray(currentGroups) ? currentGroups : groups).map((group) => {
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

    setSavedGroups((currentGroups) =>
      (Array.isArray(currentGroups) ? currentGroups : groups).map((group) => {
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
    setSavedGroups((currentGroups) =>
      (Array.isArray(currentGroups) ? currentGroups : groups).map((group) =>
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

  function recordContribution(groupId, contributionData) {
    setSavedGroups((currentGroups) =>
      (Array.isArray(currentGroups) ? currentGroups : groups).map((group) => {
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

  const value = {
    groups,
    loading,
    error: error ? error.message : "",
    retry: refetch,
    createGroup,
    toggleMemberPayment,
    addMember,
    removeMember,
    recordContribution,
  };

  return (
    <GroupsContext.Provider value={value}>{children}</GroupsContext.Provider>
  );
}
