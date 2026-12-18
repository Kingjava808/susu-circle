import { NavLink } from "react-router-dom";
import useGroups from "../Hooks/useGroups";
import useLocalStorage from "../Hooks/useLocalStorage";

function Navbar() {
  const { groups } = useGroups();
  const [excludedContributionIds, setExcludedContributionIds] =
    useLocalStorage("susu-circle-dashboard-excluded-contributions", []);
  const excludedIds = new Set(
    (Array.isArray(excludedContributionIds)
      ? excludedContributionIds
      : []
    ).map(String)
  );

  const totalContributions = groups.reduce(
    (total, group) =>
      total +
      (Array.isArray(group.contributions)
        ? group.contributions.reduce(
            (groupTotal, contribution) => {
              if (
                contribution.id !== undefined &&
                contribution.id !== null &&
                excludedIds.has(String(contribution.id))
              ) {
                return groupTotal;
              }

              return groupTotal + Number(contribution.amount);
            },
            0
          )
        : 0),
    0
  );

  function handleResetTotal() {
    const confirmed = window.confirm(
      "Reset the displayed collected total? Contribution records will remain unchanged."
    );

    if (!confirmed) return;

    const contributionIds = groups.flatMap((group) =>
      Array.isArray(group.contributions)
        ? group.contributions
            .map((contribution) => contribution.id)
            .filter((id) => id !== undefined && id !== null)
        : []
    );

    setExcludedContributionIds(contributionIds);
  }

  const linkStyle = ({ isActive }) =>
    `rounded-lg px-4 py-2 text-sm font-medium transition ${
      isActive
        ? "bg-emerald-500/10 text-emerald-400"
        : "text-slate-400 hover:bg-slate-800 hover:text-white"
    }`;

  return (
    <nav className="border-b border-slate-800 bg-slate-900">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-6 py-4">
        <div>
          <h1 className="text-xl font-bold text-white">
            Susu<span className="text-emerald-400">Circle.</span>
          </h1>
          <p className="text-xs text-slate-400">
            Save together. Grow together.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          <NavLink to="/" end className={linkStyle}>
            Home
          </NavLink>

          <NavLink to="/groups" className={linkStyle}>
            Groups
          </NavLink>

          <NavLink to="/groups/new" className={linkStyle}>
            + Create Group
          </NavLink>
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-lg border border-emerald-500/20 bg-emerald-500/10 px-4 py-2 text-sm font-medium text-emerald-400">
              Collected: GH₵{totalContributions.toFixed(2)}
            </span>
            <button
              type="button"
              onClick={handleResetTotal}
              className="rounded-lg border border-slate-700 px-4 py-2 text-sm font-medium text-slate-300 transition hover:bg-slate-800 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-400"
            >
              Reset Total
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
