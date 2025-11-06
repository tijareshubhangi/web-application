import React, { useContext } from "react";
import CardItem from "./CardItem";
import {PostContext} from '../context/PostContext';

export default function CardList() {
   const {state, POSTER_PER_PAGE} = useContext(PostContext);
   const[posts, CurrentPage] = state;

   const startIndex = (CurrentPage - 1) * POSTER_PER_PAGE;
   const pagePosts = posts.slice(startIndex, startIndex + POSTER_PER_PAGE);

    return 
    (
     <div className="card-list">
            {pagePosts.length === 0 ?  (
               <p> No posts to display</p>
            ) :    (
                pagePosts.map(post => <CardItem key={post.id} post={post}/>)
        
        )}
            </div>        
    );
}