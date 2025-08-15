import React from "react";
import styles from "./cart.module.css";

const Cart = ({ item }) => {
  const { title, id } = item;

  return (
    <ul className={styles.ul_1}>
      <li>{id}</li>
      <li>{title}</li>
    </ul>
  );
};

export default Cart;
