import type { Post } from '../types';

// Ready-made, styled views. Your job is to decide *which one* to show, in PostsByUser.tsx.

export function LoadingState() {
  return (
    <div role="status" className="flex items-center gap-3 py-8 text-slate-600">
      <span className="h-5 w-5 animate-spin rounded-full border-2 border-indigo-200 border-t-indigo-600" aria-hidden="true" />
      Loading posts…
    </div>
  );
}

export function ErrorState({ message, onRetry }: { message: string; onRetry?: () => void }) {
  return (
    <div role="alert" className="rounded-lg border border-red-200 bg-red-50 p-4 text-red-700">
      <p className="font-medium">Could not load posts.</p>
      <p className="mt-1 text-sm">{message}</p>
      {onRetry && (
        <button
          type="button"
          onClick={onRetry}
          className="mt-3 rounded-lg bg-slate-200 px-3 py-1.5 text-sm font-medium text-slate-800 hover:bg-slate-300 focus:outline-none focus:ring-2 focus:ring-slate-300"
        >
          Try again
        </button>
      )}
    </div>
  );
}

export function EmptyState() {
  return (
    <div className="rounded-lg border border-dashed border-slate-300 bg-slate-50 p-8 text-center text-slate-500">
      This user has no posts yet.
    </div>
  );
}

export function PostList({ posts }: { posts: Post[] }) {
  return (
    <ul className="divide-y divide-slate-200 overflow-hidden rounded-lg border border-slate-200">
      {posts.map((post) => (
        <li key={post.id} className="bg-white px-4 py-3 hover:bg-slate-50">
          <h3 className="font-medium capitalize text-slate-900">{post.title}</h3>
          <p className="mt-1 line-clamp-2 text-sm text-slate-600">{post.body}</p>
        </li>
      ))}
    </ul>
  );
}
