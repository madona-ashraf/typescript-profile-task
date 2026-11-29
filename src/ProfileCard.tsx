import './ProfileCard.css';

interface ProfileCardProps {
  name: string;
  role: string;
  age: number;
}

export function ProfileCard({ name, role, age }: ProfileCardProps) {
  return (
    <div className="profile-card">
      <h2>{name}</h2>
      <p className="role">{role}</p>
      <p className="age">Age: {age}</p>
    </div>
  );
}