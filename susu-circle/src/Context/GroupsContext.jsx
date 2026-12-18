import { createContext, useState } from "react";
import useFetch from "../Hooks/useFetch";
import api from "../api";

// eslint-disable-next-line react-refresh/only-export-components
export const GroupsContext = createContext(null);

export function GroupsProvider({ children }) {
  const {
    data: groupData,
    loading: groupsLoading,
    error: groupsError,
    refetch: refetchGroups,
  } = useFetch("/groups");

  const {
    data: memberData,
    loading: membersLoading,
    error: membersError,
    refetch: refetchMembers,
  } = useFetch("/members");

  const {
    data: contributionData,
    loading: contributionsLoading,
    error: contributionsError,
    refetch: refetchContributions,
  } = useFetch("/contributions");

  const [saving, setSaving] = useState(false);
  const [actionError, setActionError] = useState("");

  const loading =
    groupsLoading || membersLoading || contributionsLoading;

  const fetchError =
    groupsError || membersError || contributionsError;

  const initialized =
    groupData !== null &&
    memberData !== null &&
    contributionData !== null;

  const groups = (groupData || []).map((group) => ({
    ...group,
    contributionAmount: Number(group.contributionAmount),
    members: (memberData || []).filter(
      (member) => String(member.groupId) === String(group.id)
    ),
    contributions: (contributionData || []).filter(
      (contribution) =>
        String(contribution.groupId) === String(group.id)
    ),
  }));

  function refreshData() {
    const refreshPromise = Promise.all([
      refetchGroups(),
      refetchMembers(),
      refetchContributions(),
    ]);

    refreshPromise.catch(() => {});
    return refreshPromise;
  }

  async function runRequest(request) {
    setSaving(true);
    setActionError("");

    try {
      return await request();
    } catch (error) {
      setActionError(
        error.response?.data?.message ||
          error.message ||
          "Something went wrong. Please try again."
      );
      throw error;
    } finally {
      setSaving(false);
    }
  }

  async function createGroup(groupData) {
    return runRequest(async () => {
      const response = await api.post("/groups", {
        ...groupData,
        contributionAmount: Number(groupData.contributionAmount),
      });

      refreshData();
      return response.data;
    });
  }

  async function toggleMemberPayment(groupId, memberId) {
    return runRequest(async () => {
      const member = (memberData || []).find(
        (item) =>
          String(item.id) === String(memberId) &&
          String(item.groupId) === String(groupId)
      );

      if (!member) {
        throw new Error("Member not found.");
      }

      await api.patch(`/members/${memberId}`, {
        paid: !member.paid,
      });

      refreshData();
    });
  }

  async function addMember(groupId, memberName, paidStatus) {
    if (!memberName || !memberName.trim()) return;

    return runRequest(async () => {
      await api.post("/members", {
        groupId: String(groupId),
        name: memberName.trim(),
        paid: paidStatus,
      });

      refreshData();
    });
  }

  async function removeMember(groupId, memberId) {
    return runRequest(async () => {
      await api.delete(`/members/${memberId}`);
      refreshData();
    });
  }

  async function recordContribution(groupId, contributionData) {
    return runRequest(async () => {
      const response = await api.post("/contributions", {
        groupId: String(groupId),
        memberId: String(contributionData.memberId),
        amount: Number(contributionData.amount),
        date: contributionData.date,
      });

      refreshData();
      return response.data;
    });
  }

  async function removeGroup(groupId) {
    return runRequest(async () => {
      const [membersResponse, contributionsResponse] =
        await Promise.all([
          api.get("/members", {
            params: { groupId: String(groupId) },
          }),
          api.get("/contributions", {
            params: { groupId: String(groupId) },
          }),
        ]);

      const groupMembers = membersResponse.data;
      const groupContributions = contributionsResponse.data;

      await Promise.all([
        ...groupMembers.map((member) =>
          api.delete(`/members/${member.id}`)
        ),
        ...groupContributions.map((item) =>
          api.delete(`/contributions/${item.id}`)
        ),
      ]);

      await api.delete(`/groups/${groupId}`);

      await refreshData();
    });
  }

  const value = {
    groups,
    loading,
    error: fetchError ? fetchError.message : "",
    initialized,
    saving,
    actionError,
    clearActionError: () => setActionError(""),
    retry: refreshData,
    createGroup,
    toggleMemberPayment,
    addMember,
    removeMember,
    recordContribution,
    removeGroup,
  };

  return (
    <GroupsContext.Provider value={value}>
      {children}
    </GroupsContext.Provider>
  );
}
