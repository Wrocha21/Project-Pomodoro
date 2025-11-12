import { NavBar } from './assets/components/NavBar'
import { Timer } from './assets/components/Timer'
import { AuthProvider } from './assets/contexts/Context'
import './assets/css/global.css'

function App() {
  return (
    <>
    <AuthProvider>
      <NavBar/>
      <Timer/>
    </AuthProvider>
    </>
  )
}

export default App
