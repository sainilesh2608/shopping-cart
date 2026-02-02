import styles from "./HomePage.module.css";
const HomePage = () => {
  return (
    <div className={styles.hero} >
      <div className={styles.heroCard}>
        <h2 className={styles.heroTitle}>Welcome to Shopping Cart</h2>
        <p className={styles.heroSubtitle}>Browse premium products, add them to your cart and checkout in seconds.</p>

        <div className={styles.features}>
          <h4>Why shop with us?</h4>
          <ul>
            <li>🔥 Best deals</li>
            <li>🚚 Fast delivery</li>
            <li>💳 Secure payments</li>
          </ul>
        </div>

      </div>
    </div>
  );
};
export default HomePage;