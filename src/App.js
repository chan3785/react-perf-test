import logo from './logo.svg';
import './App.css';
import InputBar from './components/inputbar';
import { useEffect, useRef } from 'react';

function App() {
  function SlowHelp() {
    const start = performance.now();
    while (performance.now() - start < 3) {} // 측정용 인위적 비용
    return <p>회사 이메일을 입력하세요.</p>;
  }

  const slowHelp = useRef(0);
  
  const slowHelpRef = useRef(null);

  useEffect(()=>{
    slowHelp.current += 1;
    slowHelpRef.current.textContent = slowHelp.current;
  })

  return (
    <div className="App">
      <header className="App-header">
        <img src={logo} className="App-logo" alt="logo" />
        <div>
          <SlowHelp/>
          <InputBar/>
        </div>
        <p>slowhelp 횟수: <span ref={slowHelpRef}>0</span>회</p>
        
      </header>
    </div>
  );
}

export default App;
