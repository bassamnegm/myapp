// component  function return html
// parent  component 
import About from "./About";
import Home from "./Home";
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
      <Home />
      <About />
    </div>

  )
}

export default App
