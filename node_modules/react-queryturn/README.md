# react-queryturn

Keep typeahead results in sync when an old request finishes after a newer one. The hook delays each search, aborts replaced requests and ignores late responses.

## Install from GitHub

```sh
npm install git+https://github.com/kalai7788/react-queryturn.git
```

## Example

```jsx
import { useQueryTurn } from 'react-queryturn';

export function Matches({ query }) {
  const result = useQueryTurn(query, async (term, signal) => {
    const url = '/api/search?q=' + encodeURIComponent(term);
    const response = await fetch(url, { signal });
    if (!response.ok) throw new Error('Search failed');
    return response.json();
  }, { delay: 250, minLength: 2 });
  if (result.status === 'idle') return null;
  if (result.status === 'error') return <button onClick={result.retry}>Try again</button>;
  if (result.status !== 'success') return <p role="status">Searching…</p>;
  return <pre>{JSON.stringify(result.data, null, 2)}</pre>;
}
```

## Integration notes

Replace /api/search with your endpoint. Include changing filters or account IDs in the scope string. Changing the callback alone does not trigger a new search. The hook keeps no result cache.

## Development

React 18+ · ESM · TypeScript declarations included. Run `npm install` and `npm test` on Node 22.

MIT · [Kalaiyarasu](https://github.com/kalai7788)
