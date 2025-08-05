import "./App.css";
import Content from "./components/content/Content";
// import Content from "./components/content/Content";
import Footer from "./components/Footer/Footer";
import Header from "./components/Header/Header";

function App() {
  return (
    <div className="container">
      <Header />
      <Content nama="UCUP" membership="Gold" />
      <Footer nama="Ahyar Pattani" />
    </div>
  );
}

export default App;
