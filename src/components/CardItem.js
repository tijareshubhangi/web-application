import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { removePost } from "../store/postsSlice";

export default function CardItem({ post }) {
  const dispatch = useDispatch();
  const view = useSelector((s) => s.postsState.view);

  const handleRemove = () => dispatch(removePost(post.id));

  return (
    <div className={`card-item ${view === "compact" ? "compact" : "card"}`}>
      <button
        className="remove-btn"
        onClick={handleRemove}
        title="Remove"
        aria-label={`Remove ${post.title}`}
      >
        ×
      </button>
      <h3>{post.title}</h3>
      <p>{post.body}</p>
    </div>
  );
}
