import { useEffect, useState } from 'react'
import './App.css'

function App() {

  const [message, setMessage] = useState("");

  useEffect(() => {
    fetch("http://localhost:4000/api/message")
      .then((res) => res.json())
      .then((data) => {
        console.log("check", data);  // ✅ inside callback
        setMessage(data.message);
      })
      .catch((err) => {
        console.log("error", err);
      });
  }, []); // ✅ empty dependency array so it runs only once

  return (
    <>
      <h1>Welcome to new project</h1>
      <h2>{message}</h2>
    </>
  );
}

export default App;