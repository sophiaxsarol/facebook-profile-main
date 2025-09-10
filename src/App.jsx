import React from 'react';
import Header from './components/Header';
import ProfileCover from './components/ProfileCover';
import ProfileNavigation from './components/ProfileNavigation';
import Intro from './components/Intro';
import PostsSection from './components/PostsSection';
import FriendsGrid from './components/FriendsGrid';
import './App.css';

function App() {
  const userData = {
    name: 'Zed',
    profilePicture: './me.jpg',
    coverPhoto: 'cover.jpg',
    bio: 'lei',
    details: [
      'From Minato',
    ],
    friends: [
      { id: 1, name: 'Trisha Kylle Belecenia', avatar: 'trisha.jpg' },
      { id: 2, name: 'Michelle Palumar', avatar: 'michelle.jpg' },
      { id: 3, name: 'Kristine Alcalde', avatar: 'kristine.jpg' },
      { id: 4, name: 'Prince John Bayani', avatar: 'bayani.jpg' },
      { id: 5, name: 'Ayeessah Chavez', avatar: 'ayeessah.jpg' },
    ],
    posts: [
      {
        id: 1,
        author: 'Zed',
        authorAvatar: './me.jpg',
        timestamp: '5 hours ago',
        content: "hello world?",
        image: ''
      },
    ]
  };

  return (
    <div className="App">
      <Header userName={userData.name} profilePicture={userData.profilePicture} />
      <div className="profile-container">
        <ProfileCover coverPhoto={userData.coverPhoto} profilePicture={userData.profilePicture} userName={userData.name} />
        <ProfileNavigation />
        <div className="profile-content">
          <div className="profile-sidebar">
            <Intro bio={userData.bio} details={userData.details} />
            <FriendsGrid friends={userData.friends} />
          </div>
          <div className="profile-main-content">
            <PostsSection posts={userData.posts} />
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;