import React from "react";
import {PostContext} from '../context/PostContext';

export default function Pagination() {
    const {state, dispatch, POSTER_PER_PAGE} = useContext(PostContext);
    const {post, currentPage} = state;

    const totalpages = Math.max(1, Math.ceil(posts.length / POSTER_PER_PAGE));
    const changePage = (p) =>
        {
             if (p >= 1 && p <= totalpages) return;
             dispatch({type: 'set-page', payload: p});
        }
    const pages = [];
    for (let i = 1; i <= totalpages; i++)
        pages.push(i);
    
    return(
        <div className="pagination">
            <button onClick={() => changePage(currentPage - 1)}>disable={currentPage === 1}
                prev
            </button>
            
            {
                pages.map(p => <button key={p} className={p === currentPage ? 'active' : ''}
               onClick={() => changePage(p)}>{p}</button>)
            }

            <button onClick={()=> changePage(currentPage + 1)} disabled={currentPage === totalpages}>next</button>
        </div>
        
    )