import './App.css'
import { useQuery } from '@tanstack/react-query'

function App() {
  useQuery({
    queryKey:["posts"],
    queryFn:
  })
  return (
    <div>Learning React Query</div>
  )
}

export default App
