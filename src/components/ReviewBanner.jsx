import "./ReviewBanner.css";
import banner from "../assets/images/review-banner.png";

function ReviewBanner() {
  return (
    <section className="review-banner">
      <img src={banner} alt="Review Banner" />
    </section>
  );
}

export default ReviewBanner;
