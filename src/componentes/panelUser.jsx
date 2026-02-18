function PanelUser({logout}){

    return (
        <section>
            <h1>User Panel</h1>
            <button onClick={logout}>log out</button>
        </section>
    )
}

export default PanelUser