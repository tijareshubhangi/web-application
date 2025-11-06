import React from "react";
import {postContext} from '../context/PostContext';

export default function ToggleView() {
    const {state, dispatch} = React.useContext(postContext);

    return (
       <button className="toggle-view-btn"
           onClick={()=> dispatch({type: 'toggle_view'})}
             title=" Toggle card view"
       >
         {
                state.view === 'card' ? 'Switch to Compact View' : 'Switch to Card View'
            }  
       </button>
    );
}



 
