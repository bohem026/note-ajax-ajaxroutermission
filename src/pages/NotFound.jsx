// import { Link } from 'react-router';
import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <section>
      <h2>404</h2>
      <p>The page cannot be found.</p>
      <Link>Return to home</Link>
    </section>
  );
}
