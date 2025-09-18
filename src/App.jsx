import { useEffect, useState } from "react";

const App = () => {
  const [users, setUsers] = useState([]);
  const [count, setCount] = useState(0);
  // console.log(users);
  const handleCount = () => {
    setCount(count + 1);
  };
  console.log(users);

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then((res) => res.json())
      .then((data) => setUsers(data));
  }, [count]);
  return (
    <>
      <h1 className="text-2xl">Hello {count}</h1>
      <button
        onClick={handleCount}
        className="p-3 bg-blue-500 rounded cursor-pointer text-white"
      >
        Increase
      </button>
    </>
  );
};

export default App;
