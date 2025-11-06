import React, { createContext, useReducer } from "react";

export const PostContext = createContext();

export const POSTER_PER_PAGE = 6;

const initialState = {
  posts: [],
  currentPage: 1,
  isFeedbackOpen: false,
  loading: true,
  view: "card", 
};

function reducer(state, action) {
  switch (action.type) {
    case "set_posts":
      return { ...state, posts: action.payload };

    case "remove_post": {
      const id = action.payload;
      const newPosts = state.posts.filter((p) => p.id !== id);
      const totalPages = Math.max(1, Math.ceil(newPosts.length / POSTER_PER_PAGE));
      const newCurrentPage = Math.min(state.currentPage, totalPages);
      return { ...state, posts: newPosts, currentPage: newCurrentPage };
    }

    case "set_page":
      return { ...state, currentPage: action.payload };

    case "toggle_view":
      return { ...state, view: state.view === "card" ? "compact" : "card" };

    case "toggle_feedback":
      return { ...state, isFeedbackOpen: !state.isFeedbackOpen };

    case "set_loading":
      return { ...state, loading: action.payload };

    default:
      return state;
  }
}

export function PostProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, initialState);

  const loadPosts = async () => {
    dispatch({ type: "set_loading", payload: true });
    try {
      const res = await fetch("https://jsonplaceholder.typicode.com/posts");
      let data = await res.json();
      if (!Array.isArray(data)) data = [];
      // set posts
      dispatch({ type: "set_posts", payload: data });
    } catch (error) {
      console.error("Fail to fetch posts:", error);
      dispatch({ type: "set_posts", payload: [] });
    } finally {
      setTimeout(() => dispatch({ type: "set_loading", payload: false }), 5000);
    }
  };

  return (
    <PostContext.Provider value={{ state, dispatch, loadPosts, POSTER_PER_PAGE }}>
      {children}
    </PostContext.Provider>
  );
}
