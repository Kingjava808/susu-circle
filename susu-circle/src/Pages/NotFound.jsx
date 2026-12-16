
import { Link } from "react-router-dom";

function NotFound() {
  return (
    <main className="flex min-h-[70vh] flex-col items-center justify-center px-6 text-center">
      <h1 className="text-8xl font-extrabold text-emerald-400">
        404
      </h1>

      <h2 className="mt-4 text-2xl font-bold text-white">
        Page Not Found
      </h2>

      <p className="mt-3 max-w-md text-slate-400">
        Sorry, the page you're looking for doesn't exist or may have
        been moved.
      </p>

      <Link
        to="/"
        className="mt-6 rounded-lg bg-emerald-500 px-6 py-3 font-semibold text-slate-950 transition hover:bg-emerald-400"
      >
        Return Home
      </Link>
    </main>
  );
}

export default NotFound;
