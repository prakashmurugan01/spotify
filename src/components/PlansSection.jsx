import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "./PlansSection.css";

const bhimLogo = "https://upload.wikimedia.org/wikipedia/en/thumb/6/65/BHIM_SVG_Logo.svg/957px-BHIM_SVG_Logo.svg.png?20210814001722";
const phonepeLogo = "https://www.logo.wine/a/logo/PhonePe/PhonePe-Logo.wine.svg";
const googleLogo = "https://img.icons8.com/?size=100&id=am4ltuIYDpQ5&format=png&color=000000";
const paytmLogo = "https://img.icons8.com/?size=100&id=68067&format=png&color=000000";

const PlansSection = () => {
  return (
    <section className="plans-section text-center text-white py-5">
      <div className="container">
        <h2 className="fw-bold">Affordable plans for any situation</h2>
        <p className="lead">
          Choose a Premium plan and listen to ad-free music without limits on your
          phone, speaker and other devices. Pay in various ways. Cancel anytime.
        </p>

        {/* Payment icons */}
        <div className="d-flex justify-content-center align-items-center gap-3 my-4 flex-wrap">
          <img src={bhimLogo} alt="BHIM UPI" className="payment-icon" />
          <img src={phonepeLogo} alt="PhonePe" className="payment-icon" />
          <img src={googleLogo} alt="Google Pay" className="payment-icon" />
          <img src={paytmLogo} alt="Paytm" className="payment-icon" />
        </div>

        <a href="#" className="more-link">+ 6 more</a>

        {/* Feature list */}
        <div className="mt-5">
          <h3 className="fw-bold">All Premium plans include</h3>
          <div className="d-flex justify-content-center mt-3 text-start flex-wrap">
            <ul className="list-unstyled me-4">
              <li>✓ Ad-free music listening</li>
              <li>✓ Download to listen offline</li>
              <li>✓ Play songs in any order</li>
              <li>✓ High audio quality</li>
              <li>✓ Listen with friends in real time</li>
              <li>✓ Organise listening queue</li>
              <li>✓ Listening insights (Your Sound Capsule)</li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PlansSection;
