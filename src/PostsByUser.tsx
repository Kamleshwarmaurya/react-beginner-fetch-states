import { useEffect, useState } from 'react';
import { API_URL, USER_IDS, type Post, type Status } from './types';
import { EmptyState, ErrorState, LoadingState, PostList } from './components/StatusViews';

export default function PostsByUser() {
  const [userId, setUserId] = useState(1);
  const [posts, setPosts] = useState<Post[]>([]);
  const [status, setStatus] = useState<Status>('loading');
  const [error, setError] = useState<string | null>(null);
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    const controller = new AbortController();

    async function loadPosts() {
      setStatus('loading');
      setError(null);
      try {
        const res = await fetch(`${API_URL}/posts?userId=${userId}`, { signal: controller.signal });
        if (!res.ok) {
          throw new Error(`Request failed with status ${res.status}`);
        }
        const data = (await res.json()) as Post[];
        setPosts(data);
        setStatus('success');
      } catch (err) {
        // Cancelled on purpose (user changed / component unmounted): not an error to show.
        if (err instanceof Error && err.name === 'AbortError') return;
        setError(err instanceof Error ? err.message : 'Something went wrong');
        setStatus('error');
      }
    }

    loadPosts();
    return () => controller.abort();
  }, [userId, reloadKey]);

  function renderContent() {
    switch (status) {
      case 'loading':
        return <LoadingState />;
      case 'error':
        return <ErrorState message={error ?? 'Something went wrong'} onRetry={() => setReloadKey((k) => k + 1)} />;
      case 'success':
        return posts.length === 0 ? <EmptyState /> : <PostList posts={posts} />;
    }
  }

  return (
    <div className="space-y-4">
      <div>
        <label htmlFor="user" className="block text-sm font-medium text-slate-700">
          User
        </label>
        <select
          id="user"
          value={userId}
          onChange={(event) => setUserId(Number(event.target.value))}
          className="mt-1 block w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-slate-900 shadow-sm outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200"
        >
          {USER_IDS.map((id) => (
            <option key={id} value={id}>
              User {id}
            </option>
          ))}
        </select>
      </div>

      {renderContent()}
    </div>
  );
}
