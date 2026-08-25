import "./MenuBanner.css";
import bannerImage from "../assets/images/menu-banner.png";

function MenuBanner() {
  return (
    <section className="menu-banner">

      <img
        src={bannerImage} alt="Food Menu Banner" className="menu-banner-img"/>
    </section>
  );
}

export default MenuBanner;