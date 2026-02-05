import "./PostCard.css";

function PostCard({ title, body }) {
  return (
    <article className="post">
      <h2 className="post_title">{title}</h2>
      <p className="post_body">{body}</p>
    </article>
  );
}

export default PostCard;
