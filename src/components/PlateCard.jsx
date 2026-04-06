import { Link } from "react-router-dom";

export default function PlateCard({ id, name, price, description, is_available }) {
  return (
    <div>
      <h2>{name}</h2>
      <p>{description}</p>
      

      <Link to={`/plates/${id}`}>Voir détail</Link>
    </div>
  );
}