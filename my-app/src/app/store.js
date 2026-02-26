import { configureStore } from '@reduxjs/toolkit'
import tasksReducer from '../parts/tasks/tasksSlice'

export default configureStore({
    reducer: {
        tasks: tasksReducer,
    },
})