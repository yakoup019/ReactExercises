import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'
import UserList from "./UserList";

function App() {

  const users = [
    { id: 1, name: "Ahmed", email: "ahmed@gmail.com" },
    { id: 2, name: "Mohamed", email: "mohamed@gmail.com" },
    { id: 3, name: "Amina", email: "amina@gmail.com" }
  ];

  return (
    <div>

      <UserList users={users} />
    </div>
  );

}

export default App
