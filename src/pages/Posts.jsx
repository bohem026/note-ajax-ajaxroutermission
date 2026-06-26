// import { Link } from 'react-router';
import { Link } from 'react-router-dom';

export default function Posts({ posts }) {
  return (
    <section>
      <h2>Posts</h2>

      {posts.length === 0 ? (
        <p>There are no registered posts.</p>
      ) : (
        <ul>
          {posts.map((post) => (
            <li key={post.id}>
              <Link to={`/posts/${post.id}`}>{post.title}</Link>
              <span>({post.createdAt || 'No date'})</span>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
