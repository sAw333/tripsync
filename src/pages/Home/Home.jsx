import Logo from "../../assets/logo.png";
import Button from "../../components/ui/Button/Button";
import Input from "../../components/ui/Input/Input";
import BackgroundImg from "../../assets/landing-bg.png";
import styles from "./Home.module.scss";

const Home = () => {
  return (
    <div className={styles.home}>
      <img className={styles.logo} src={Logo} alt="TripSync" width="150px" />
      <h1>
        Travel <span className={styles.gradientText}>Together</span>.
      </h1>
      <h1>
        Explore <span className={styles.gradientText}>More.</span>
      </h1>
      <p>
        Join group trips with like-
        <br />
        minded travelers.
      </p>
      <Input
        iconBefore={<i className="ri-search-line"></i>}
        className={styles.searchInput}
        placeholder="Search for trips..."
      />
      <Button variant="solid">Explore Trips</Button>
      <section>
        <div className={styles.feature}>
          <i class="ri-verified-badge-line"></i>
          <span>Verified Hosts</span>
        </div>
        <div className={styles.feature}>
          <i class="ri-secure-payment-line"></i>
          <span>Secure Payments</span>
        </div>
        <div className={styles.feature}>
          <i class="ri-user-community-line"></i>
          <span>Great Communities</span>
        </div>
      </section>
      <div className={styles.backgroundImage}>
        <img src={BackgroundImg} alt="Travel Background" />
        <h1>How it works</h1>
      </div>
    </div>
  );
};

export default Home;
