import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { toggleView } from "../store/postsSlice";

export default function ToggleView() {
  const view = useSelector((s) => s.postsState.view);
  const dispatch = useDispatch();

  return (
    <button
      className="toggle-view-btn"
      onClick={() => dispatch(toggleView())}
      title="Toggle card view"
    >
      {view === "card" ? "Switch to Compact View" : "Switch to Card View"}
    </button>
  );
}
