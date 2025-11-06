import React, { useContext } from "react";
import {postContext} from '../context/PostContext';
import ToggleView from "./ToggleView";

export default function Header() {
    const {dispatch} = useContext(postContext);

    return (
       <header className="app-header">
           <h1>Posts Viewer</h1>
           <div className="header-controls">
             <ToggleView />
                <button className="feedback-btn"
                   onClick={() => dispatch ({type : 'toggle_feedback'})}>
                  We are Listening
                </button>    
           </div>
       </header>
    );
}
