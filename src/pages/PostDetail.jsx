// import { useParams, useNavigate } from 'react-router';
import { useParams, useNavigate } from 'react-router-dom';

export default function PostDetail({ posts, onDelete }) {
  const { id } = useParams();
  const navigate = useNavigate();

  const post = posts.find((p) => String(p.id) === String(id));

  if (!post) {
    return (
      <section>
        <h3>This post does not exist.</h3>
        <button onClick={() => navigate('/posts')}>Go to posts</button>
      </section>
    );
  }

  return (
    <section>
      <h2>{post.title}</h2>
      <span>{post.createdAt || 'No date'}</span>
      <article>{post.content}</article>
      <div className='button-container'>
        <button onClick={() => navigate(`/posts`)}>Go to posts</button>
        <button onClick={() => navigate(`/posts/${id}/edit`)}>Edit</button>
        <button onClick={() => onDelete(id)}>Delete</button>
      </div>
    </section>
  );
}
