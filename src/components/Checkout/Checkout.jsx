import { useNavigate, Navigate } from "react-router-dom";
import { serverTimestamp } from "firebase/firestore";
import { useCart } from "../../hooks/useCart";
import { useEffect, useState } from "react";
import { onAuthStateChanged, signOut } from "firebase/auth";
import { auth } from "../../firebase/config";
import {handleAddProduct} from "../../firebase/db.js"
import toast from "react-hot-toast";

function Checkout() {
    const navigate = useNavigate();
    const { cart , clearCart} = useCart();
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
            setUser(currentUser);
            setLoading(false);
        });
        return () => unsubscribe();
    }, []);

    if (loading) {
        return <p>Cargando sesión...</p>;
    }

    if (!user) {
        return <Navigate to="/login" replace />;
    }

    const handleSubmit = async (e) => {
        e.preventDefault();
        const form = e.target;
        const name = form.name.value;
        const email = form.email.value;
        const phone = form.phone.value;
        const address = form.address.value;

        const newOrder = {
            user: { name, email, phone, address },
            items: cart,
            time: serverTimestamp(),
        };

        const response = await handleAddProduct(newOrder)

        if (response.ok) {
            navigate('/');
            clearCart();
            toast.success(`Muchas gracias por tu compra! Tu número de orden es: ${response.id}`)
            signOut(auth);
        } else {
            toast.error(`Hubo un error.`)
        }
    };

    return (
        <div>
            {user && <p>Bienvenido, {user.email}</p>}
            <h2>Checkout</h2>
            <form onSubmit={handleSubmit}>
                <fieldset className="fieldset">
                    <legend className="fieldset-legend">Fullname</legend>
                    <input id="name" type="text" className="input" placeholder="Pepito Perez" required />
                </fieldset>
                <fieldset className="fieldset">
                    <legend className="fieldset-legend">Email</legend>
                    <input id="email" type="email" className="input" placeholder="pepito@gmail.com" required />
                </fieldset>
                <fieldset className="fieldset">
                    <legend className="fieldset-legend">Phone number</legend>
                    <input id="phone" type="text" className="input" placeholder="+5491123456489" required />
                </fieldset>
                <fieldset className="fieldset">
                    <legend className="fieldset-legend">Address</legend>
                    <input id="address" type="text" className="input" placeholder="Konoha 123" required />
                </fieldset>

                <button type="submit" className="btn">
                    Finalizar compra
                </button>

                <button type="button" className="btn" onClick={() => signOut(auth)}>
                    Cerrar sesión
                </button>
            </form>
        </div>
    );
}

export default Checkout;
