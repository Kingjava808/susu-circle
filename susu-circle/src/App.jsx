
import { Routes, Route } from "react-router-dom";
import useGroups from "./Hooks/useGroups";

import Navbar from "./Components/Navbar";
import Home from "./Pages/Home";
import Groups from "./Pages/Groups";
import GroupDetails from "./Pages/GroupDetails";
import NotFound from "./Pages/NotFound";
import CreateGroup from "./Pages/CreateGroup";

function App() {
  const {
    loading,
    error,
    initialized,
    retry,
  } = useGroups();

  if (loading && !initialized) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-950 text-emerald-400">
        Loading your savings groups...
      </div>
    );
  }

  if (error && !initialized) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center gap-4 bg-slate-950 text-white">
        <p className="text-red-400">{error}</p>
        <button
          onClick={retry}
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

      {error && (
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-6 pt-4">
          <p role="alert" className="text-sm text-red-400">
            {error}
          </p>
          <button
            onClick={retry}
            className="rounded-lg bg-emerald-500 px-5 py-2 font-semibold text-slate-950"
          >
            Try Again
          </button>
        </div>
      )}

      <Routes>
        <Route
          path="/"
          element={<Home />}
        />

        <Route
          path="/groups"
          element={<Groups />}
        />

        <Route path="/groups/:id" element={<GroupDetails />} />

        <Route path="/groups/new" element={<CreateGroup />} />

        <Route path="*" element={<NotFound />} />
      </Routes>

      <footer className="border-t border-slate-800 py-6 text-center text-sm text-slate-500">
        © 2026 Susu Circle. Save together. Grow together.
      </footer>
    </div>
  );
}

export default App;
