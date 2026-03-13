import './App.css';
import Hero from './components/hero';
import Navigation from './components/navigation';
import Footer from './components/footer';

function App() {
  return (
    <div className="App">
      <header className="App-header">
        <Navigation />
        <Hero />
        <Footer/>
      </header>
    </div>
  );
}

export default App;
