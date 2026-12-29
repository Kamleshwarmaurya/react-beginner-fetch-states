import { useEffect, useState } from 'react';
// TODO: you will also need API_URL, Post and Status from './types'.
import { USER_IDS } from './types';
// Styled views you can render once your state is in place:
// import { EmptyState, ErrorState, LoadingState, PostList } from './components/StatusViews';

export default function PostsByUser() {
  const [userId, setUserId] = useState(1);
  // TODO: you will also need state for the posts, the status and the error message, e.g.
  //   const [posts, setPosts] = useState<Post[]>([]);
  //   const [status, setStatus] = useState<Status>('loading');
  //   const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    // TODO:
    // 1. Create an AbortController.
    // 2. Set status to 'loading', then fetch `${API_URL}/posts?userId=${userId}` with { signal: controller.signal }.
    // 3. If !res.ok, throw an Error (fetch does NOT reject on 404/500 by itself).
    // 4. On success: store the posts and set status 'success'.
    // 5. On error: ignore an AbortError; otherwise store the message and set status 'error'.
    // 6. Return a cleanup function that calls controller.abort().
  }, [userId]);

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

      {/* TODO: show <LoadingState />, <ErrorState message={…} />, <EmptyState /> or <PostList posts={…} />
          depending on the status and on whether the posts array is empty. */}
      <div className="rounded-lg border border-dashed border-slate-300 bg-slate-50 p-8 text-center text-slate-500">
        Starter: posts for user {userId} will appear here once you add the fetch in <code>PostsByUser.tsx</code>.
      </div>
    </div>
  );
}
