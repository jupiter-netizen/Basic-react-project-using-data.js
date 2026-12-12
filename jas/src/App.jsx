import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'
import MemberCard from './Components/TeamMemberCard'
import { team } from './Data/data'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <h1>This is my team</h1>
      {
        team.map(member=>{
          return(<MemberCard key={member.id} id={member.id} name={member.name} role={member.role} />)
        })
      }
      
    </>
  )
}

export default App
