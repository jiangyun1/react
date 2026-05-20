import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import Header from './components/Header';
import Home from './pages/Home/index';
import 'antd/dist/reset.css';
import './App.css';

function App() {
  return (
    <div
      style={{
        minWidth: 1200,
        height: '100%',
      }}
    >
      <Router>
        <Header />
        <Routes>
          <Route path="/" element={<Home />} />
        </Routes>
      </Router>
    </div>
  );
}

export default App;
