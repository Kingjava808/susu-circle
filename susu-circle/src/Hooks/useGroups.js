import { useContext } from "react";
import { GroupsContext } from "../Context/GroupsContext";

function useGroups() {
  const context = useContext(GroupsContext);

  if (context === null) {
    throw new Error("useGroups must be used within a GroupsProvider.");
  }

  return context;
}

export default useGroups;
