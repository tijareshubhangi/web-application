import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { removePost } from "../store/postsSlice"; 

const CardList = ({ isCompact }) => {
  const dispatch = useDispatch();
  const { posts, currentPage, posterPerPage } = useSelector(
    (state) => state.postsState
  );

  const startIndex = (currentPage - 1) * posterPerPage;
  const endIndex = startIndex + posterPerPage;
  const visiblePosts = posts.slice(startIndex, endIndex);

  return (
    <div className="card-list">
      {visiblePosts.map((post) => (
        <div
          key={post.id}
          className={`card-item ${isCompact ? "compact" : ""}`}
        >
          <button
            className="remove-btn"
            onClick={() => dispatch(removePost(post.id))} 
          >
            ✕
          </button>
          <h3>{post.title}</h3>
          <p>{post.body}</p>
        </div>
      ))}
    </div>
  );
};

export default CardList;
