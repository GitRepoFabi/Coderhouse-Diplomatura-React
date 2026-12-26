import { useState, useContext } from "react"
import styles from "./ItemCount.module.css"
import { Button } from "@mui/material"
import { CartContext } from '../../context/CartContext'

function ItemCount({ item }) {
  const stock = Number(item.stock) || 0;

  const [count, setCount] = useState(stock > 0 ? 1 : 0);
  const { addToCart } = useContext(CartContext)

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

  const handleAddToCart = () => addToCart({ ...item, count })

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

      <Button
        size="small"
        variant="contained"
        onClick={handleAddToCart}
        fullWidth
      >
        Agregar al Carrito
      </Button>

    </div>


  );
}

export default ItemCount;
