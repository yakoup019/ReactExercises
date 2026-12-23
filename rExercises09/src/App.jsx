
import React, { useState, useEffect } from "react";

function App() {
  const [username, setUsername] = useState("");
  const [search, setSearch] = useState("");
  const [user, setUser] = useState(null);

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const response = await fetch(`https://api.github.com/users/${search}` );

        const data = await response.json();

        setUser(data);
      } catch (error) {
        console.log("error", error);
      }
    };

    fetchUser();
  }, [search]);

  const handleSearch = (e) => {
    e.preventDefault();
    setSearch(username);
  };

  return (
    <div>
      <h3>GitHub User Search</h3>

      <form onSubmit={handleSearch}>
        <input
          type="text"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />

        <button type="submit">Search</button>
      </form>

      {user && (
        <div>
          <h3>{user.name}</h3>

          <img src={user.avatar_url} alt="User" width="100"
          />

          <p>Location: {user.location || "N/A"}</p>

          <p>Public Repos: {user.public_repos}</p>
        </div>


      )}
    </div>
  );
}

export default App;
