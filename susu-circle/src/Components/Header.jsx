
function Header() {
  return (
    <header className="border-b border-slate-800 bg-slate-900">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-white">
            Susu<span className="text-emerald-400">Circle.</span>
          </h1>
          <p className="text-xs text-slate-400">
            Save together. Grow together.
          </p>
        </div>

        <div className="rounded-full border border-emerald-500/30 bg-emerald-500/10 px-4 py-2 text-sm font-medium text-emerald-400">
          Group Savings
        </div>
      </div>
    </header>
  );
}

export default Header;
