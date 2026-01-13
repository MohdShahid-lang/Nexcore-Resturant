import {
  BrowserRouter as Router,
  Route,
  Routes,
  BrowserRouter,
  Link,
} from "react-router-dom";
import Home from "./Home.jsx";
import About from "./About.jsx";
import Contact from "./Contact.jsx";
import Menu from "./Menu.jsx";
import Form from "./Form.jsx";
function App() {
  return (
    <>
      <BrowserRouter>
        <Link to="/"></Link>
        <Link to="/home"></Link>
        <Link to="/about"></Link>
        <Link to="/contact"></Link>
        <Link to="/menu"></Link>
        <Link to="/form"></Link>

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/home" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/menu" element={<Menu />} />
          <Route path="/form" element={<Form />} />
        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;
