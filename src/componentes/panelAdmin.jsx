function PanelAdmin({logout}){
    return(
        <section>
            <h1>Admin Panel</h1>
            <button onClick={logout}>log out</button>
        </section>
    )
}

export default PanelAdmin