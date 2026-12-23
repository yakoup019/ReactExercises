import { useEffect ,useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'

function App() {

  const [title, setTitle] = useState("Welcome")
  const [name, setName] = useState("")
  const [greating, setGreeting] = useState ("")

  useEffect(() => {
    if (name || greating) {
      document.title = name + " " + greating;
    } else {
      document.title = title;
    }

    console.log(title);
  }, [name, greating, title]);
  return (
    <div>
      
      <h2>Enter your Name</h2>
      <input type="text" value={name} 
      onChange={((e)=> setName(e.target.value))} />

      <h2>choose a greating</h2>
      <input type="text" value={greating} 
      onChange={((e)=> setGreeting(e.target.value))} />
    </div>
  )
}
export default App
