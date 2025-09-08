// component  function return html
// parent  component 
import About from "./About";
import Counter from "./Counter";
import Home from "./Home";
import List from "./List";
import Test from "./Test";
function App() {
  // here write logic
  let mydiv = <h1>iti</h1>;
  return (
    // write ui html css
    // <div>
    //   {mydiv}
    //   <h1>Day 1</h1>
    // </div>
    <div>
      {/* <List /> */}
      <Test />
    </div>

  )
}

export default App
