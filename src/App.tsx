import { BrowserRouter, Routes, Route } from "react-router"
import NotFound from "./components/NotFound"
import Tasks from "./components/Tasks"
import Dashboard from "./pages/Dashboard"
import Task from "./components/Task"
import Login from "./pages/Login"

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Dashboard />}>
          <Route index element={<Tasks />} />
        </Route>
        <Route path="*" element={<NotFound />} />
        <Route path="/tasks/:id" element={<Task />} />
        <Route path="/login" element={<Login />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App