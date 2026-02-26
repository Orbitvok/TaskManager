import { useState } from 'react'
import { useDispatch } from 'react-redux'
import { taskAdded } from './tasksSlice'

export const NewTaskForm = () => {
    const [text, setText] = useState('')
    const dispatch = useDispatch()

    const onTextChanged = (e) => setText(e.target.value)

    const onSaveTaskClick = () => {
        if (text.trim()) {
            dispatch(taskAdded(text))
            setText('')
        }
    }

    return (
        <div>
            <h2>Добавить новую задачу</h2>
            <form>
                <p>
                    <label>Текст задачи:</label>
                    <input
                        id="taskText"
                        type="text"
                        value={text}
                        onChange={onTextChanged}
                        placeholder="Введите описание задачи"
                    />
                </p>
                <button type="button" onClick={onSaveTaskClick}>
                    Добавить задачу
                </button>
            </form>
        </div>
    )
}