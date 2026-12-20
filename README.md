# Post Dashboard

A React and Vite dashboard that loads posts from JSONPlaceholder and filters them by title.

## Run locally

```sh
npm install
npm run dev
```

For a production build, run `npm run build`.

## File organization

- `src/api/postsApi.js` fetches and parses posts.
- `src/reducer/postsReducer.js` handles loading, success, and error transitions.
- `src/components/` contains the post, list, and controlled filter form.
- `src/App.jsx` loads posts on mount and derives the filtered list during render.
- `src/main.jsx` mounts the application.

## Challenges

The request can finish after the component unmounts. The effect aborts the request during cleanup and ignores results after cancellation. Filtering uses the original posts and the current input so the two lists cannot get out of sync.
