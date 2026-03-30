export default async function Page() {
  const users = ["VICTOIRE", "DIMITRY", "DJIBRIL"];

  return (
    <div>
      <h1>Liste des utilisateurs</h1>

      {users.map((user, index) => (
        <p key={index}>{user}</p>
      ))}
    </div>
  );
}