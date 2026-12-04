import type { ComponentType } from 'react';

import About from './Pages/About';
import Home from './Pages/Home';
import PlantBuddy from './Pages/PlantBuddy';
import Projects from './Pages/Projects';
import SwordMaiden from './Pages/SwordMaiden';
import Videography from './Pages/Videography';
import { getRoute } from './paths';

const routes: Record<string, ComponentType> = {
  '/about': About,
  '/projects': Projects,
  '/projects/Videography': Videography,
  '/projects/plant-buddy': PlantBuddy,
  '/projects/swordmaiden': SwordMaiden,
};

function App() {
  const Page = routes[getRoute()] ?? Home;

  return <Page />;
}

export default App;
