import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getProductById } from "../../mock/asyncMock";
import ItemDetail from "../ItemDetail/ItemDetail";
import Spinner from "../Spinner/Spinner";

function ItemDetailContainer() {
  const [producto, setProducto] = useState(null);

  const { id } = useParams();

  useEffect(() => {
    getProductById(Number(id))
      .then((p) => setProducto(p))
      .catch((e) => console.error(e));
  }, [id]);

  if (!producto)
    return (
      <div>
        <h2>Cargando...</h2>
        <Spinner />
      </div>
    );
  return <ItemDetail producto={producto} />;
}

export default ItemDetailContainer;
