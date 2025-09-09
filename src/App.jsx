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
function App() {
  // here write logic
  const [flag, setFlag] = useState(true);
  let mydiv = <h1>iti</h1>;
  return (
    // write ui html css
    // <div>
    //   {mydiv}
    //   <h1>Day 1</h1>
    // </div>
    <div>
      <button onClick={() => setFlag(false)}> die</button>
      {/* <List /> */}
      {flag && <Effect />}
    </div>

  )
}

export default App
