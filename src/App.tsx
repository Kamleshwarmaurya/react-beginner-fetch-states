import PostsByUser from './PostsByUser';

export default function App() {
  return (
    <main className="min-h-screen bg-slate-100 px-4 py-10">
      <div className="mx-auto max-w-2xl rounded-2xl bg-white p-6 shadow-md ring-1 ring-slate-200">
        <h1 className="text-2xl font-semibold text-slate-900">Fetch posts with loading, error and empty states</h1>
        <p className="mt-1 text-sm text-slate-600">
          Pick a user and load their posts from JSONPlaceholder with <code>useEffect</code> + <code>fetch</code>.
        </p>
        <div className="mt-6">
          <PostsByUser />
        </div>
      </div>
    </main>
  );
}
