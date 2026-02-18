import "./App.css";
import Login from "./componentes/login";
import Logout from "./componentes/logout";
import PanelAdmin from "./componentes/panelAdmin";
import PanelUser from "./componentes/panelUser";

import { useState } from "react";

function App() {
  const [userloggedin, setUserloggedin] = useState(null)

  return (
    <div className="maincontainer">
      {
      !userloggedin
        ? <Login setUser={setUserloggedin}/>
        : userloggedin.role === "admin"
          ? <PanelAdmin logout={()=> setUserloggedin(null)}/>
          : <PanelUser logout={()=> setUserloggedin(null)}/>

      }
    </div>
  )
}


export default App;
