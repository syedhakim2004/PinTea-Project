import { Home } from './pages/Home';
import { Menu } from './pages/Menu';
import { Contact } from './pages/Contact';
import { Navbar } from './components/Navbar';

function App() {
  return (
    <div className="bg-black text-white selection:bg-terracotta-500 selection:text-white">
      <Navbar />
      <Home />
      <Menu />
      <Contact />
    </div>
  );
}

export default App;
