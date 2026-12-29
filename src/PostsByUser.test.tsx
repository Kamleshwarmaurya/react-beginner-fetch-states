import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import App from './App';
import type { Post } from './types';

const fetchMock = vi.fn<typeof fetch>();

function jsonResponse(data: unknown, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { 'Content-Type': 'application/json' },
  });
}

function makePosts(userId: number, count = 2): Post[] {
  return Array.from({ length: count }, (_, i) => ({
    userId,
    id: userId * 100 + i,
    title: `User ${userId} post ${i + 1}`,
    body: `Body of post ${i + 1}`,
  }));
}

/** A fetch that never settles by itself, but rejects with AbortError when its signal aborts (like the real one). */
function pendingUntilAborted(_input: RequestInfo | URL, init?: RequestInit) {
  return new Promise<Response>((_resolve, reject) => {
    init?.signal?.addEventListener('abort', () => reject(new DOMException('Aborted', 'AbortError')));
  });
}

beforeEach(() => {
  fetchMock.mockReset();
  vi.stubGlobal('fetch', fetchMock);
});

afterEach(() => {
  vi.unstubAllGlobals();
});

describe('PostsByUser', () => {
  it('shows loading, then the posts', async () => {
    let resolve!: (res: Response) => void;
    fetchMock.mockReturnValueOnce(new Promise<Response>((r) => (resolve = r)));

    render(<App />);
    expect(screen.getByText(/loading posts/i)).toBeInTheDocument();
    expect(fetchMock).toHaveBeenCalledWith(
      'https://jsonplaceholder.typicode.com/posts?userId=1',
      expect.objectContaining({ signal: expect.any(AbortSignal) }),
    );

    resolve(jsonResponse(makePosts(1)));

    expect(await screen.findByText('User 1 post 1')).toBeInTheDocument();
    expect(screen.getByText('User 1 post 2')).toBeInTheDocument();
    expect(screen.queryByText(/loading posts/i)).not.toBeInTheDocument();
  });

  it('shows an error message when the request fails', async () => {
    fetchMock.mockResolvedValueOnce(jsonResponse({ message: 'boom' }, 500));

    render(<App />);

    const alert = await screen.findByRole('alert');
    expect(alert).toHaveTextContent(/could not load posts/i);
    expect(screen.queryByText(/loading posts/i)).not.toBeInTheDocument();
  });

  it('shows the empty state when the API returns []', async () => {
    fetchMock.mockResolvedValueOnce(jsonResponse([]));

    render(<App />);

    expect(await screen.findByText(/no posts/i)).toBeInTheDocument();
    expect(screen.queryByRole('listitem')).not.toBeInTheDocument();
  });

  it('aborts the request on unmount', () => {
    fetchMock.mockImplementation(pendingUntilAborted);

    const { unmount } = render(<App />);
    expect(fetchMock).toHaveBeenCalledTimes(1);
    const signal = fetchMock.mock.calls[0][1]?.signal;
    expect(signal?.aborted).toBe(false);

    unmount();

    // Cleanup aborted the request, so no state update can happen after unmount.
    expect(signal?.aborted).toBe(true);
  });

  it("changing the user fetches that user's posts", async () => {
    const user = userEvent.setup();
    fetchMock.mockImplementation(async (input) => {
      const userId = Number(new URL(String(input)).searchParams.get('userId'));
      return jsonResponse(makePosts(userId));
    });

    render(<App />);
    expect(await screen.findByText('User 1 post 1')).toBeInTheDocument();

    await user.selectOptions(screen.getByLabelText('User'), '3');

    expect(fetchMock).toHaveBeenLastCalledWith(
      'https://jsonplaceholder.typicode.com/posts?userId=3',
      expect.objectContaining({ signal: expect.any(AbortSignal) }),
    );
    expect(await screen.findByText('User 3 post 1')).toBeInTheDocument();
    expect(screen.queryByText('User 1 post 1')).not.toBeInTheDocument();
  });
});
