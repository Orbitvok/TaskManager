import { createSlice, nanoid } from '@reduxjs/toolkit'

const initialState = [
    {
        id: '1',
        text: 'Купить продукты',
        completed: false,
        createdAt: '10.02.2025, 15:30:45',
    },
    {
        id: '2',
        text: 'Сделать зарядку',
        completed: true,
        createdAt: '11.02.2025, 09:15:20',
    },
]

const tasksSlice = createSlice({
    name: 'tasks',
    initialState,
    reducers: {
        taskAdded: {
            reducer(state, action) {
                state.push(action.payload)
            },
            prepare(text) {
                return {
                    payload: {
                        id: nanoid(),
                        text,
                        completed: false,
                        createdAt: new Date().toLocaleString(),
                    },
                }
            },
        },
        taskToggled(state, action) {
            const task = state.find(task => task.id === action.payload)
            if (task) {
                task.completed = !task.completed
            }
        },
    },
})

export const { taskAdded, taskToggled } = tasksSlice.actions
export default tasksSlice.reducer