import "./ProfileCard.css";

export default function ProfileCard({ name, title, imageUrl }) {
  return (
    <article className="profile-card">
      <img src={imageUrl} alt={title} />
      <h3>{name}</h3>
      <p>{title}</p>
    </article>
  );
}
