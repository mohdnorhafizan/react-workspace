import Navbar from './Navbar';
import Home from './Home';
import WorkTasks from './WorkTasks';
import Technology from './Technology';

export default function App() {
  return (
    <>
      <Navbar />
      <Home />
      <div className="section-separator"></div>
      <WorkTasks />
      <div className="section-separator"></div>
      <Technology />
    </>
  );
}
