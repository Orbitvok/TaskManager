import { useState } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { taskToggled } from './tasksSlice'
import { NewTaskForm } from './NewTaskForm'

export const TasksList = () => {
    const [searchQuery, setSearchQuery] = useState('')
    const tasks = useSelector((state) => state.tasks)
    const dispatch = useDispatch()

    const filteredTasks = tasks.filter((task) =>
        task.text.toLowerCase().includes(searchQuery.toLowerCase())
    )

    const totalTasks = filteredTasks.length
    const completedTasks = filteredTasks.filter((task) => task.completed).length
    const pendingTasks = totalTasks - completedTasks

    const renderedTasks = filteredTasks.map((task) => (
        <div key={task.id} className="task-excerpt">
            <div style={{ display: 'flex', alignItems: 'center'}}>
                <input
                    type="checkbox"
                    checked={task.completed}
                    onChange={() => dispatch(taskToggled(task.id))}
                />
                <h3 style={{ textDecoration: task.completed ? 'line-through' : 'none' }}>
                    {task.text}
                </h3>
            </div>
            <p>Создано: {task.createdAt}</p>
        </div>
    ))

    return (
        <div>
            <NewTaskForm />

            <div>
                <label>Поиск задач: </label>
                <input
                    id="search"
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Введите текст..."
                />
            </div>

            <div>
                <h3>Статистика</h3>
                <p>Всего задач: {totalTasks}</p>
                <p>Выполнено: {completedTasks}</p>
                <p>В процессе: {pendingTasks}</p>
            </div>

            <div>
                <h2>Список задач</h2>
                {renderedTasks.length > 0 ? renderedTasks : <p>Задачи не найдены</p>}
            </div>
        </div>
    )
}