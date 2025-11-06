import React, { useEffect, useState } from "react";
import "./App.css";
import Header from "./components/Header";
import CardList from "./components/CardList";
import Pagination from "./components/Pagination";
import FeedbackModal from "./components/FeedbackModal";
import LoadingScreen from "./components/LoadingScreen";

import { useDispatch, useSelector } from "react-redux";
import { loadPostsWithDelay } from "./store";

function App() {
  const dispatch = useDispatch();
  const loading = useSelector((state) => state.postsState.loading);

  // Local state for modal open/close and view toggle
  const [isFeedbackOpen, setIsFeedbackOpen] = useState(false);
  const [isCompact, setIsCompact] = useState(false);

  useEffect(() => {
    dispatch(loadPostsWithDelay());
  }, [dispatch]);

  if (loading) return <LoadingScreen />;

  return (
    <div className="app-container">
      <Header
        onToggleView={() => setIsCompact(!isCompact)}
        onOpenFeedback={() => setIsFeedbackOpen(true)}
        isCompact={isCompact}
      />
      <main>
        <CardList isCompact={isCompact} />
        <Pagination />
      </main>
      {isFeedbackOpen && (
        <FeedbackModal isOpen={isFeedbackOpen} onClose={() => setIsFeedbackOpen(false)} />
      )}
    </div>
  );
}

export default App;
