import { useState } from "react";
import styles from "./ItemCount.module.css";

function ItemCount({ item }) {
  const stock = Number(item) || 0;

  const [count, setCount] = useState(stock > 0 ? 1 : 0);

  const handleIncrease = () => {
    if (count < stock) {
      setCount((prev) => prev + 1);
    }
  };

  const handleDecrease = () => {
    if (count > 1) {
      setCount((prev) => prev - 1);
    }
  };

  return (
    <div className={styles.container}>
      <button
        className={`${styles.button} ${styles.decrease}`}
        onClick={handleDecrease}
        disabled={count <= 1}
      >
        -
      </button>
      <p className={styles.number}>{count}</p>
      <button
        className={`${styles.button} ${styles.increase}`}
        onClick={handleIncrease}
        disabled={count >= stock}
      >
        +
      </button>
    </div>
  );
}

export default ItemCount;
