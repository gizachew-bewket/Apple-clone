// import "../src/assets/css/bootstrap.css";
import "bootstrap/dist/css/bootstrap.min.css";
import "./App.css";
import Header from "../components/Header/Header.jsx";
import Footer from "../components/Footer/Footer.jsx";
import FirstSection from "../components/FirstSection/FirstSection.jsx";
import SecondSection from "../components/SecondSection/SecondSection.jsx";
import ThirdSection from "../components/ThirdSection/ThirdSection.jsx";
import FourthSection from "../components/FourthSection/FourthSection.jsx";
import FifthSection from "../components/FifthSection/FifthSection.jsx";
import SixthSection from "../components/SixthSection/SixthSection.jsx";

function App() {
  return (
    <div>
      <Header />
      <FirstSection />
      <SecondSection />
      <ThirdSection />
      <FourthSection />
      <FifthSection />
      <SixthSection />
      <Footer />
    </div>
  );
}

export default App;
