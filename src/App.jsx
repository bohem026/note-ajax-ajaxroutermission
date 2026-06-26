import { useState, useEffect } from 'react';
// import { Routes, Route, useNavigate } from 'react-router';
import { Routes, Route, useNavigate } from 'react-router-dom';
import './App.css';

import Layout from './components/Layout';
import Home from './pages/Home';
import Posts from './pages/Posts';
import PostDetail from './pages/PostDetail';
import PostNew from './pages/PostNew';
import PostEdit from './pages/PostEdit';
import NotFound from './pages/NotFound';

function App() {
  const [posts, setPosts] = useState([]);
  const [loaded, setLoaded] = useState(false);
  const navigate = useNavigate();

  // Post deletion function (used in PostDetail, etc.)
  const handleDelete = (id) => {
    if (window.confirm('Are you sure you want to delete this post?')) {
      setPosts((prevPosts) => prevPosts.filter((post) => post.id !== Number(id)));
      alert('It has been deleted.');
      navigate('/posts');
    }
  };

  useEffect(() => {
    let alive = true;

    fetch('/data/blog.json')
      .then((res) => {
        if (!res.ok) throw new Error();
        return res.json();
      })
      // Data loading successful
      .then((result) => {
        if (alive) {
          setPosts(result);
          setLoaded(true); // Handle loading completion
        }
      })
      .catch((err) => {
        if (alive) {
          setLoaded(true); // Finish loading even if an error occurs
        }
      });

    // Cleanup function executed upon unmounting
    return () => {
      alive = false;
    };
  }, []); // Empty array: Execute only once upon mounting

  return (
    <Routes>
      <Route path="/" element={<Layout loaded={loaded} />}>
        <Route index element={<Home posts={posts} />} />
        <Route path="posts" element={<Posts posts={posts} />} />
        <Route path="posts/:id" element={<PostDetail posts={posts} onDelete={handleDelete} />} />
        <Route path="posts/new" element={<PostNew setPosts={setPosts} />} />
        <Route path="posts/:id/edit" element={<PostEdit posts={posts} setPosts={setPosts} />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}

export default App;
