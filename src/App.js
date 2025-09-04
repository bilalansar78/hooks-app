import logo from './logo.svg';
import './App.css';
import SendData from './components/SendData';
import LearnReef from './components/LearnReef';

function App() {
  return (
    <div className="App">
      <h1>Learn REF</h1>
<LearnReef/>
      <h1>PROPs</h1>
<SendData/>
    </div>
  );
}

export default App;
