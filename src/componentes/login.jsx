import { useState } from "react"

export default function Login({setUser}){

    const handleLogin = e => {
        e.preventDefault()
    }



    return(
        <section className="loginp">
            <form onSubmit={handleLogin}>
                <div className="logtext">
                    <h1>log in</h1>
                </div>


                <p>please log in pressing the button below</p>

                <button onClick={()=>setUser({role: "admin"})}>log in as Admin</button>
                <button onClick={()=>setUser({role: "user"})}>log in as User</button>
            </form>

            
        </section>
    )
}