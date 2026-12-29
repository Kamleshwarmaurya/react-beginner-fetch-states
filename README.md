# Fetch posts with loading, error and empty states

**Level:** Beginner · **Stack:** React 19 + TypeScript + Vite + Tailwind

> You are on the **solution** branch. Switch to `main` for the starter.

Practise fetching data in `useEffect` and handling every state a real request can be in — including cancelling it.

## Open in StackBlitz

- Starter: https://stackblitz.com/github/Kamleshwarmaurya/react-beginner-fetch-states
- Solution: https://stackblitz.com/github/Kamleshwarmaurya/react-beginner-fetch-states/tree/solution

## Run locally

```bash
npm install
npm run start   # dev server (calls https://jsonplaceholder.typicode.com)
npm test        # Vitest + Testing Library, fetch is mocked
```

## Your task

Show a user picker (users 1–10) and the posts of the selected user from
`https://jsonplaceholder.typicode.com/posts?userId=<id>`. Track a `status` of `loading` / `success` / `error`,
treat a non-2xx response as an error, and show an empty state when the user has no posts. Cancel the in-flight
request with an `AbortController` when the user changes or the component unmounts.

## Requirements

- [ ] Fetch in `useEffect` with `[userId]` as the dependency
- [ ] `status` state: `'loading' | 'success' | 'error'`, plus `posts` and an error message
- [ ] Check `res.ok` and throw for 4xx/5xx — `fetch` only rejects on network errors
- [ ] Render `LoadingState`, `ErrorState`, `EmptyState` (for `[]`) or `PostList`
- [ ] Create an `AbortController`, pass its `signal` to `fetch`, and call `abort()` in the effect cleanup
- [ ] Ignore the `AbortError` that an aborted request throws (don't show it as an error)
- [ ] Changing the select loads the new user's posts

## Test cases

1. shows loading, then the posts
2. shows an error message when the request fails
3. shows the empty state when the API returns []
4. aborts the request on unmount
5. changing the user fetches that user's posts

## Hints

- Effect cleanup runs before the next effect and on unmount — the right place for `controller.abort()`.
- A discriminated `status` beats several booleans (`isLoading`, `hasError`) that can contradict each other.
- `err.name === 'AbortError'` identifies a cancelled request.
- In dev, React StrictMode mounts effects twice — you'll see one aborted request in the Network tab. That's expected.
- Angular equivalent: `HttpClient.get()` in a service; unsubscribing (or `switchMap` on the userId stream) cancels the request,
  like `abort()` does here.

## Files to work in

- `src/PostsByUser.tsx` — state, the effect and choosing which view to render
- `src/components/StatusViews.tsx` — ready-made styled views (no changes needed)
- `src/PostsByUser.test.tsx` — the tests (read them, don't change them)

← Back to the [React practice index](https://github.com/Kamleshwarmaurya/react-practice-index)
