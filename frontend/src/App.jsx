import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import ItemsPage from './pages/ItemsPage';
import PostItem from './pages/PostItem';
import NotFound from './pages/NotFound';
import './components/ui.css';

function App() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/lost" element={<ItemsPage mode="lost" />} />
        <Route path="/found" element={<ItemsPage mode="found" />} />
        <Route path="/post" element={<PostItem />} />
        <Route path="/edit/:id" element={<PostItem />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
      <Footer />
    </>
  );
}

export default App;
