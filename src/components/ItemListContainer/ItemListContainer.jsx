import styles from "./ItemListContainer.module.css";
import { useState, useEffect } from "react";
import { getProducts, getFilterProducts } from "../../firebase/db";
import ItemList from "../ItemList/ItemList";
import Spinner from "../Spinner/Spinner";
import { useParams } from "react-router-dom";

const ItemListContainer = ({ greeting }) => {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const { id } = useParams();

  useEffect(() => {

    if (id) {
      setLoading(false);
      getFilterProducts(id).then((data) => setItems(data));
      return;
    }
    getProducts()
      .then((data) => {
        setItems(data);
      })
      .catch((error) => {
        console.error("Error al cargar productos:", error);
      })
      .finally(() => {
        setLoading(false);
      });
  }, [id]);

  if (loading) {
    return (
      <div className={styles.ItemList}>
        <h2>Cargando productos...</h2>
        <Spinner />
      </div>
    );
  }

  return (
    <div className={styles.ItemList}>
      <h1>{greeting}</h1>
      <ItemList items={items} />
    </div>
  );
};

export default ItemListContainer;
