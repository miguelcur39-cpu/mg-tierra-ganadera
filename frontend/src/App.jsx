
import './App.css';

import Header from './components/Header';
import Footer from './components/Footer';

import Inicio from './pages/Inicio';
import Nosotros from './pages/Nosotros';
import MisionVision from './pages/MisionVision';
import Servicios from './pages/Servicios';
import Clientes from './pages/Clientes';
import Galeria from './pages/Galeria';
import Testimonios from './pages/Testimonios';
import Contacto from './pages/Contacto';

import Fabricantes from './pages/Fabricantes';
import Articulos from './pages/Articulos';
import RedesSociales from './pages/RedesSociales';

function App() {
  return (
    <div>
      <Header />

      <main>
        <Inicio />

        <Nosotros />

        <MisionVision />

        <Servicios />

        <Clientes />

        <Galeria />

        <Testimonios />

        <Contacto />

        <Fabricantes />

        <Articulos />

        <RedesSociales />
      </main>

      <Footer />
    </div>
  );
}

export default App;
