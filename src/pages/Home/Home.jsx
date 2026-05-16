import Logo from "../../assets/logo.png";
import Button from "../../components/ui/Button/Button";
import Input from "../../components/ui/Input/Input";
import BackgroundImg from "../../assets/landing-bg.png";
import styles from "./Home.module.scss";
import { useNavigate } from "react-router-dom";

const Home = () => {
  const navigate = useNavigate();

  const handleExploreTrips = () => {
    // Logic to navigate to the trips listing page
    navigate("/login");
    console.log("Explore Trips button clicked");
  };

  return (
    <div className={styles.home}>
      <section className={styles.homeHeader}>
        <img className={styles.logo} src={Logo} alt="TripSync" width="150px" />
      </section>

      <section className={styles.homeContent}>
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
          name="Explore trips"
        />
        <Button variant="solid" fullWidth onClick={handleExploreTrips}>
          Explore Trips
        </Button>
        <div className={styles.featuresDisplay}>
          <div className={styles.feature}>
            <i className="ri-verified-badge-line"></i>
            <span>Verified Hosts</span>
          </div>
          <div className={styles.feature}>
            <i className="ri-secure-payment-line"></i>
            <span>Secure Payments</span>
          </div>
          <div className={styles.feature}>
            <i className="ri-user-community-line"></i>
            <span>Great Communities</span>
          </div>
        </div>
      </section>

      <section className={styles.homeFooter}>
        <img src={BackgroundImg} alt="Travel Background" />
      </section>
    </div>
  );
};

export default Home;
