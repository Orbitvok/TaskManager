import { Outlet } from 'react-router-dom'

function Root() {
    return (
        <div id="main">
            <div id="main-page">
                <h2>Менеджер задач</h2>
                <hr />
                <Outlet />
            </div>
        </div>
    )
}

export default Root