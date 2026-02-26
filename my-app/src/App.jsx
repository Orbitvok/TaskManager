import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Root from './app/root'
import { TasksList } from './parts/tasks/TasksList'

const router = createBrowserRouter([
    {
        path: '/',
        element: <Root />,
        children: [
            { index: true, element: <TasksList /> },
            { path: 'tasks', element: <TasksList /> },
        ],
    },
])

function App() {
    return <RouterProvider router={router} />
}

export default App