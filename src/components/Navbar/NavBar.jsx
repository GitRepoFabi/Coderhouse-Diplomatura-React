import { useState, useEffect } from "react";
import { NavLink, Link } from "react-router-dom";
import { getCategories } from "../../mock/asyncMock";
import CartWidget from "../CartWidget/CartWidget";
import styles from "./Navbar.module.css";
import logo from "../../../src/assets/images/logo.jpg";

const NavBar = () => {
  const [categories, setCategories] = useState([]);

  useEffect(() => {
    getCategories()
      .then((res) => setCategories(res))
      .catch((error) => console.error("Error cargando categorías:", error));
  }, []);
  return (
    <nav className={styles.navbar}>
      <Link to="/" className={styles.logoLink}>
        <img src={logo} alt="logo ecommerce" className={styles.logo} />
      </Link>

      <ul className={styles.navList}>
        {categories.map((category) => (
          <li key={category} className={styles.navItem}>
            <NavLink
              to={`/category/${category}`}
              className={({ isActive }) =>
                isActive ? `${styles.navLink} ${styles.active}` : styles.navLink
              }
            >
              {category.charAt(0).toUpperCase() + category.slice(1)}
            </NavLink>
          </li>
        ))}
      </ul>

      <CartWidget />
    </nav>
  );
  // return (
  //   <div className={styles.navbar}>
  //     <Link to="/">
  //       <img src={logo} alt="logo ecommerce" />
  //     </Link>

  //     <ul>
  //       {categories.map((category) => (
  //         <li key={category}>
  //           <NavLink to={`/category/${category}`}>
  //             {category.charAt(0).toUpperCase() + category.slice(1)}
  //           </NavLink>
  //         </li>
  //       ))}
  //     </ul>
  //     <CartWidget />
  //   </div>
  // );
};

export default NavBar;
