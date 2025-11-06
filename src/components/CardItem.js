import React from "react";
import {PostContext} from '../context/PostContext';


export default function CardItem({post})
{
   const { dispatch, state } = React.useContext(PostContext);
   const { View } = state;

   const handleRemove = () => {
      dispatch({type: 'remove_post', payload: post.id});
   }
   return(
         <div className={`card-item ${View === 'compact' ? 'compact' : 'card'}`} >
               <button className="remove-btn"
                  onClick={handleRemove}
                  title="Remove"
                  >
                </button>
                <h3>{post.title}</h3>
                <p>{post.body}</p>
         </div>
   )
}


