import './App.css';
import Header from './components/Header';
import CardList from './components/CardList';
import React, { useContext, useEffect } from 'react';
import Pagination from './components/Pagination';
import FeedbackModel from './components/FeedbackModel';
import { PostContext } from './context/PostContext';
import LoadingScreen from './components/LoadingScreen';
function App() {
 
const {state, dispatch, loadPosts} = useContext(PostContext);
const { loading } = state;

useEffect(()=>
  {loadPosts()},
 []);

 if(loading) return <LoadingScreen/>
  return (
      <div className='app-container'>
           <Header/>
            <main>
              <CardList/>
              <Pagination/>
            </main>
           <FeedbackModel/>
      </div>

  );
}

export default App;
