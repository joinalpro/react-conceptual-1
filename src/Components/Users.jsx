import { use } from "react";
import User from "./User";

const Users = ({ userPromise }) => {
  const users = use(userPromise);
  // console.log(users);

  return (
    <>
      <h1>Hello React Developer</h1>
      <div className="grid grid-cols-4 gap-3 ">
        {users.map((user) => (
          <User key={user.id} user={user}></User>
        ))}
      </div>
    </>
  );
};

export default Users;
