import "./Hero.css";
import { Link } from "react-router-dom";
import heroVideo from "../assets/videos/hero-banner.mp4";

function Hero() {
  return (
    <section className="hero-video">

      <video
        className="hero-banner-video"
        autoPlay
        muted
        loop
        playsInline
      >
        <source src={heroVideo} type="video/mp4" />
      </video>

    </section>
  );
}

export default Hero;