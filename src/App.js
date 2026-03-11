import './App.css';
import 'bootstrap/dist/css/bootstrap.css';
import 'bootstrap/dist/js/bootstrap.bundle.min';
import{Navbar} from'./components/Navbar/navbar';
import{Home} from'./components/Home/home';
import{New} from'./components/New/new';
import{Shop} from'./components/Shop/shop';
import{Tracerorder, Trackerorder} from'./components/Trackerorder/trackerorder';


function App() {
  return (
    <>
      <Navbar />
      <Home />
      <New/>
      <Shop/>
      <Trackerorder/>

    </>
  );
}

export default App;
