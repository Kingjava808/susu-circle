
import { Link } from "react-router-dom";
import useGroups from "../Hooks/useGroups";

function Home() {
  const { groups } = useGroups();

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
    <main className="mx-auto max-w-7xl px-6 py-10">
      <section className="mb-10">
        <p className="mb-2 text-sm font-semibold uppercase tracking-widest text-emerald-400">
          Your savings dashboard
        </p>

        <h2 className="text-3xl font-bold text-white md:text-4xl">
          Welcome to Susu Circle
        </h2>

        <p className="mt-3 max-w-2xl text-slate-400">
          Keep track of your savings, monitor contributions, and grow
          financially together.
        </p>

        <Link
          to="/groups"
          className="mt-6 inline-block rounded-lg bg-emerald-500 px-5 py-3 font-semibold text-slate-950 transition hover:bg-emerald-400"
        >
          View Savings Groups
        </Link>
      </section>

      <section className="grid gap-4 sm:grid-cols-3">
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
    </main>
  );
}

export default Home;
