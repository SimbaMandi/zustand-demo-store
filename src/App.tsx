import { BrowserRouter, Routes, Route } from "react-router"
import NotFound from "./components/NotFound"
import Tasks from "./components/Tasks"

<Route path="/" element={<Tasks />} />

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App