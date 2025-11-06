import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";

export const fetchPosts = createAsyncThunk("posts/fetchPosts", async () => {
  const res = await fetch("https://jsonplaceholder.typicode.com/posts");
  const data = await res.json();
  return Array.isArray(data) ? data : [];
});

const POSTER_PER_PAGE = 6;

const initialState = {
  posts: [],
  currentPage: 1,
  view: "card", // 'card' or 'compact'
  isFeedbackOpen: false,
  loading: true,
  posterPerPage: POSTER_PER_PAGE,
};

const postsSlice = createSlice({
  name: "posts",
  initialState,
  reducers: {
    removePost(state, action) {
      const id = action.payload;
      state.posts = state.posts.filter((p) => p.id !== id);
      const totalPages = Math.max(1, Math.ceil(state.posts.length / state.posterPerPage));
      if (state.currentPage > totalPages) {
        state.currentPage = totalPages;
      }
    },
    setPage(state, action) {
      state.currentPage = action.payload;
    },
    toggleView(state) {
      state.view = state.view === "card" ? "compact" : "card";
    },
    toggleFeedback(state) {
      state.isFeedbackOpen = !state.isFeedbackOpen;
    },
    setLoading(state, action) {
      state.loading = action.payload;
    },
    resetPosts(state) {
      state.posts = [];
      state.currentPage = 1;
    },
  },
  extraReducers(builder) {
    builder
      .addCase(fetchPosts.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchPosts.fulfilled, (state, action) => {
        state.posts = action.payload;
      })
      .addCase(fetchPosts.rejected, (state) => {
        state.posts = [];
      });
  },
});

export const { removePost, setPage, toggleView, toggleFeedback, setLoading, resetPosts } =
  postsSlice.actions;

export default postsSlice.reducer;
