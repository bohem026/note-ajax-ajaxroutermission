import { useState } from 'react';
// import { useNavigate } from 'react-router';
import { useNavigate } from 'react-router-dom';
import { v4 as uuidv4 } from 'uuid';

export default function PostNew({ setPosts }) {
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();

    const newId = uuidv4();

    const newPost = {
      id: newId,
      title: title,
      content: content,
      createdAt: new Date().toISOString().split('T')[0], // 'YYYY-MM-DD'
    };

    // fetch 후 데이터 배열에, 배열에 값을 추가
    setPosts((prevPosts) => [...prevPosts, newPost]);

    alert('The post has been successfully registered.');
    navigate(`/posts/${newId}`);
  };

  return (
    <section>
      <h2>PostNew</h2>

      <form onSubmit={handleSubmit}>
        <div>
          <label htmlFor="title">Title</label>
          <input
            type="text"
            id="title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Please enter the title"
          />
        </div>

        <div>
          <label htmlFor="content">Content</label>
          <textarea
            id="content"
            rows="10"
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder="Please enter the content"
          />
        </div>

        <div>
          <button type="submit">Register</button>
        </div>
      </form>
    </section>
  );
}
