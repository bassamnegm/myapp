// component  function return html
// parent  component 
import { useState } from "react";
import About from "./About";
import Counter from "./Counter";
import Effect from "./Effect";
import Form from "./Form";
import FormHook from "./FormHook";
import Home from "./Home";
import List from "./List";
import Todo from "./Todo";
import { Route, Routes } from "react-router-dom";
import Nav from "./Nav";
import Auth from "./Auth";
import MovieDet from "./MovieDet";
import Dashboread from "./Dashboread";
import { favContext } from "./contextCondfig/favCountext";
import Fav from "./Fav";
function App() {
  const [fav, setFav] = useState([]);
  // here write logic
  return (
    <favContext.Provider value={{ fav, setFav }}>
      <Nav />
      <Routes>
        <Route path="home" Component={Home} />
        <Route path="form" Component={FormHook} />
        <Route Component={Auth}>
          <Route path="movie" Component={List} />
          <Route path="fav" Component={Fav} />
          <Route path="movie/:id" Component={MovieDet} />
        </Route>
        <Route path="dashboard" Component={Dashboread}>
          <Route path="home" Component={Home} />
          <Route path="counter" Component={Counter} />
        </Route>
      </Routes>
    </favContext.Provider>
  )
}

export default App
