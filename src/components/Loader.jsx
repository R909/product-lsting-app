const Loader = () => {
  return (
    <div className="flex min-h-[70vh] items-center justify-center px-6">
      <div className="glass-panel flex items-center gap-4 rounded-full px-5 py-4">
        <div className="h-10 w-10 animate-spin rounded-full border-4 border-sky-200 border-t-sky-600" />
        <div>
          <p className="text-sm font-semibold text-slate-900">Loading catalog</p>
          <p className="text-xs text-slate-500">Fetching the latest product picks</p>
        </div>
      </div>
    </div>
  );
};

export default Loader;
