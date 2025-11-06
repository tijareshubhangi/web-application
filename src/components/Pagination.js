import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { setPage } from "../store/postsSlice";

export default function Pagination() {
  const dispatch = useDispatch();
  const { posts, currentPage, posterPerPage } = useSelector((s) => s.postsState);
  const totalPages = Math.max(1, Math.ceil(posts.length / posterPerPage));
  const pages = Array.from({ length: totalPages }, (_, i) => i + 1);

  const changePage = (p) => {
    if (p < 1 || p > totalPages) return;
    dispatch(setPage(p));
  };

  return (
    <div className="pagination">
      <button disabled={currentPage === 1} onClick={() => changePage(currentPage - 1)}>
        Prev
      </button>

      {pages.map((p) => (
        <button
          key={p}
          className={p === currentPage ? "active" : ""}
          onClick={() => changePage(p)}
        >
          {p}
        </button>
      ))}

      <button
        disabled={currentPage === totalPages}
        onClick={() => changePage(currentPage + 1)}
      >
        Next
      </button>
    </div>
  );
}
