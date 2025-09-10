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
function App() {
  // here write logic

  return (
    <>
      <Nav />
      <Routes>
        <Route path="home" Component={Home} />
        <Route path="form" Component={FormHook} />
        <Route Component={Auth}>
          <Route path="movie" Component={List} />

        </Route>
      </Routes>
    </>
  )
}

export default App
