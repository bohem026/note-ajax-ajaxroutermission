import { useState, useEffect } from 'react';
// import { useParams, useNavigate } from 'react-router';
import { useParams, useNavigate } from 'react-router-dom';

export default function PostEdit({ posts, setPosts }) {
  const { id } = useParams();
  const navigate = useNavigate();

  const post = posts.find((p) => String(p.id) === String(id));

  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');

  // 컴포넌트가 마운트되거나 post 데이터를 찾았을 때 폼의 초기값 세팅
  useEffect(() => {
    if (post) {
      setTitle(post.title);
      setContent(post.content);
    }
  }, [post]);

  if (!post) {
    return (
      <section>
        <h3>Cannot find the post to edit.</h3>
        <button onClick={() => navigate('/posts')}>Go to posts</button>
      </section>
    );
  }

  const handleSubmit = (e) => {
    e.preventDefault();

    setPosts((prevPosts) =>
      prevPosts.map((p) => (String(p.id) === String(id) ? { ...p, title: title, content: content } : p)),
    );

    alert('The text has been successfully edited.');
    navigate(`/posts/${id}`);
  };

  return (
    <section>
      <h2>PostEdit</h2>

      <form onSubmit={handleSubmit}>
        <div>
          <label htmlFor="title">Title</label>
          <input type="text" id="title" value={title} onChange={(e) => setTitle(e.target.value)} />
        </div>

        <div>
          <label htmlFor="content">Content</label>
          <textarea id="content" rows="10" value={content} onChange={(e) => setContent(e.target.value)} />
        </div>

        <div>
          <button type="submit">Edit complete</button>
        </div>
      </form>
    </section>
  );
}
