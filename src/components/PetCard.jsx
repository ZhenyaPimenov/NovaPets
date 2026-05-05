import Card from './Card.jsx';

export default function PetCard({ type, name, description }) {
  return (
    <Card badge={type} title={name}>
      {description}
    </Card>
  );
}
