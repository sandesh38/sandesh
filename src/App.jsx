import logo from './logo.svg';
import './App.css';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Projects from './components/Projects';
import ContactForm from './components/ContactForm';
function App() {
  return (
    <>
      <Header />
      <Hero />
      <About /> 
      <Projects />
      <ContactForm/>
      </>
  );
}

export default App;
