import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from "./companent/Header/Header";
import Hero from "./companent/Hero/Hero";
import Coffe from "./companent/Coffe/Coffe";
import Checkout from "./companent/Checkout/Checkout"; 
import Success from "./companent/Success/Success";
import './App.css';

function App() {
  return (
    <Router>
      <Header />
      <Routes>  
        <Route path="/" element={<><Hero /><Coffe /></>} />
        <Route path="/checkout" element={<Checkout />} />
        <Route path="/success" element={<Success />} />
      </Routes>
    </Router>
  );
}

export default App;