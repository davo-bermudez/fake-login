export default function Logout({changeState, username}){
    return(
        <div className="maincontainer">

            <h1> you logged in succesfully {username}</h1>

            <p>to log out press the button below</p>

            <button onClick={()=> changeState()}>log out</button>

        </div>
    )
}