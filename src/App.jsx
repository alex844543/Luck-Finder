import { useState,useEffect } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const [luck, setLuck] = useState(null);
  const [message,setMessage] = useState('');
  const [loading,setLoading]=useState(false);



  const handleCLick = ()=>{
    setLoading(true);
    setLuck(null);
    setMessage('')

    setTimeout(()=>{
      const random = Math.floor(Math.random()*100)+1;
      setLuck(random);
      setLoading(false);

      if(random > 80){
        setMessage("🌟 Today’s your lucky day!")
      }else if(random > 50){
        setMessage("🙂 Pretty good luck!")
      }else{
        setMessage('"😬 Better luck next time!"')
      }

    },3000)
  }

  useEffect(()=>{
    if(luck > 80){
        document.body.style.background = 'green'
      }else if(luck > 50){
       document.body.style.background = 'yellow'
      }else if(luck > 0){
   document.body.style.background = 'red'
      }

  },[luck])

  const resetBtn = ()=>{
    setLuck(null);
    setMessage('');
    setLoading(false);
    document.body.style.background = 'aquamarine'
  }



  return (
    <>
    <div>
<h1>Luck Finder</h1>
{!loading && !message&& (<button onClick={handleCLick}>Find Your luck</button>)}



{loading && (
  <div>
    <h1>Finding Your Luck....</h1>
    <div className="spinner"></div>
  </div>
)}

{luck && (
  <div>
    <h1>This Is Your Luck !!</h1>
    <h2>{luck}%</h2>
    <h3>{message}</h3>
    <button onClick={resetBtn}>Try Again</button>
  </div>
)}

    </div>
  
    </>
  )
}

export default App
