const User = ({ user }) => {
  return (
    <div className="border border-amber-500 p-2">
      <h2>{user.name}</h2>
    </div>
  );
};

export default User;
