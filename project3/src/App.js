import logo from './logo.svg';
import './App.css';
import AboutUs from './components/AboutUs';
import Footer from './components/Footer';
import Header from './components/Header';
import Home from './components/Home';
import OurWork from './components/OurWork';
import Services from './components/Services';


function App() {
  return (
    <div >
      <Header/>
      <Home/>
      <Services/>
      <AboutUs/>
      <OurWork/>
      <Footer/>
      
    </div>
  );
}

export default App;
