import './App.css';
import { useDispatch, useSelector } from 'react-redux';
import { increment, decrement, incrementByAmount } from './reducer/counterSlice';
import Parent from './component/parent';
import HooksInFunctional from './component/hooksInFunctional';

function App() {
  const count = useSelector((state) => state.counter.value); // Replace with actual state from Redux
  const dispatch = useDispatch(); // Replace with actual dispatch function from Redux
  return (
    
      <div className='counter'>
       <h2>Redux Counter</h2>
       <p>Count: {count}</p>
      <button onClick={() => dispatch(increment())}>Increment</button>
      <button onClick={() => dispatch(decrement())}>Decrement</button>
      <button onClick={() => dispatch(incrementByAmount(5))}>Add 5</button>
      {/* <Parent /> Render the Parent component to demonstrate prop drilling  */}
      <div style={{ marginTop: '20px', border: '2px solid blue', padding: '10px' }}>
      {/* <HooksInFunctional /> Render the hooks demo component  */}
      </div>
    </div>
  );
}

export default App;
