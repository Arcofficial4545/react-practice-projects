import { useState } from 'react'
import Kanbanboard from './components/Kanbanboard/kanbanboard'

function App() {
  const [count, setCount] = useState(0)

return(
  <>
<Kanbanboard/>
  </>
  )
}

export default App
