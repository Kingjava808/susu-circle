import { NavLink } from "react-router-dom";

function Navbar() {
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
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
