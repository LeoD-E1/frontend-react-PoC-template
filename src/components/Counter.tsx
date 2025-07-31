import { useState } from 'react';
import styles from '../styles/counter.module.css';

const Counter = () => {
  const [count, setCount] = useState(0);

  return (
    <div className={styles.counter}>
      <p className={styles.count}>Count: {count}</p>
      <div className={styles.counterControls}>
        <button className={styles.button} onClick={() => setCount(count + 1)}>
          Increment
        </button>
        <button
          className={styles.button}
          onClick={() => {
            if (count > 0) {
              setCount(count - 1);
            }
          }}
        >
          Decrement
        </button>
      </div>
    </div>
  );
};

export default Counter;
