import { configureStore } from "@reduxjs/toolkit";
import postsReducer, { fetchPosts, setLoading } from "./postsSlice";

const store = configureStore({
  reducer: {
    postsState: postsReducer,
  },
});

export const loadPostsWithDelay = () => async (dispatch) => {
  try {
    dispatch(setLoading(true));
    await dispatch(fetchPosts());
  } catch (err) {
    console.error("Failed to fetch posts", err);
  } finally {
    setTimeout(() => dispatch(setLoading(false)), 5000);
  }
};

export default store;

