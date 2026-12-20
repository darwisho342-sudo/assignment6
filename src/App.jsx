import { useEffect, useReducer, useState } from "react";
import { fetchPosts } from "./api/postsApi";
import { postsReducer, initialState } from "./reducer/postsReducer";
import PostList from "./components/PostList";
import FilterForm from "./components/FilterForm";

function App() {
  const [state, dispatch] = useReducer(postsReducer, initialState);
  const [filter, setFilter] = useState("");

  useEffect(() => {
    const controller = new AbortController();

    async function loadPosts() {
      dispatch({ type: "FETCH_START" });

      try {
        const posts = await fetchPosts(controller.signal);
        if (!controller.signal.aborted) {
          dispatch({ type: "FETCH_SUCCESS", payload: posts });
        }
      } catch (error) {
        if (!controller.signal.aborted) {
          dispatch({
            type: "FETCH_ERROR",
            payload: error.message || "Could not load posts.",
          });
        }
      }
    }

    loadPosts();

    return () => controller.abort();
  }, []);

  const filteredPosts = state.posts.filter((post) =>
    post.title.toLowerCase().includes(filter.trim().toLowerCase())
  );

  return (
    <main>
      <h1>Post Dashboard</h1>
      <FilterForm filter={filter} setFilter={setFilter} />

      {state.loading ? (
        <p role="status">Loading posts...</p>
      ) : state.error ? (
        <p role="alert">Error: {state.error}</p>
      ) : filteredPosts.length === 0 ? (
        <p>No posts found.</p>
      ) : (
        <PostList posts={filteredPosts} />
      )}
    </main>
  );
}

export default App;
