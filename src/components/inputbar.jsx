import { useEffect, useRef, useState } from 'react';

function InputBar() {
    const [value, setValue] = useState('');

    const start = useRef(0);
    const count = useRef(0);
    const durationRef = useRef([]);
 
    const countSpanRef = useRef(null);
    const timeSpanRef = useRef(null);
  
    const handleChangeText = (e) => {
      setValue(e.target.value);
    };
    
    start.current = performance.now();
  
    useEffect(() => {
      const end = performance.now();
      const duration = (end - start.current)
      
      count.current += 1;
      durationRef.current.push(duration)
      countSpanRef.current.textContent = count.current;
      timeSpanRef.current.textContent = durationRef.current.join(', ')
    });
    
    return <div>
        <input placeholder="react-form-perf-test" onChange={handleChangeText} value={value}/>
        <p>리렌더링 횟수: <span ref={countSpanRef}>0</span>회</p>
        <p>리렌더링 시간: <span ref={timeSpanRef}>0</span>ms</p>
    </div>
}

export default InputBar