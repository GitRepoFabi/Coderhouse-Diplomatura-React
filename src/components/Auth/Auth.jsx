import { useState } from 'react';
import { createUserWithEmailAndPassword, signInWithEmailAndPassword } from 'firebase/auth';
import { auth } from '../../firebase/config';
import '../../index.css'
import { useNavigate } from 'react-router-dom';

const Auth = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState(null);
    const navigate = useNavigate();

    const handleAuth = async (isRegister) => {
        setError("")

        try {
            if (isRegister) {
                await createUserWithEmailAndPassword(auth, email, password);
            } else {
                await signInWithEmailAndPassword(auth, email, password);
                navigate('/checkout')
            }
        } catch (error) {
            setError(error.message);
        }
    }

    return (
        <div>
            <h2>Iniciar Sesión</h2>

            <form onSubmit={(e) => e.preventDefault()}>
                <fieldset className="fieldset">
                    <input
                        id='name'
                        type="email"
                        className="input"
                        placeholder="Email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                    />
                </fieldset>

                <fieldset className="fieldset">
                <input
                    id='password'
                    type="password"
                    className="input"
                    placeholder="Contraseña"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                />
                </fieldset>

                <button className="btn" type="button" onClick={() => handleAuth(false)}>Iniciar sesión</button>
                <button className="btn" type="button" onClick={() => handleAuth(true)}>Registrarse</button>
            </form>
            {error && <p>{error}</p>}
        </div>
    );
}

export default Auth;