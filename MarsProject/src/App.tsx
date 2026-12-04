import type { ComponentType } from 'react';

// One component for each page
import About from './Pages/About';
import Home from './Pages/Home';
import PlantBuddy from './Pages/PlantBuddy';
import Projects from './Pages/Projects';
import SwordMaiden from './Pages/SwordMaiden';
import Videography from './Pages/Videography';
// Helper that reads the current address
import { getRoute } from './paths';

// Each address and the page it shows
const routes: Record<string, ComponentType> = {
  '/about': About,
  '/projects': Projects,
  // The Commercial page keeps the Videography address
  '/projects/Videography': Videography,
  '/projects/plant-buddy': PlantBuddy,
  '/projects/swordmaiden': SwordMaiden,
};

// Picks the page from the address, Home if nothing matches
function App() {
  const Page = routes[getRoute()] ?? Home;

  return <Page />;
}

export default App;
