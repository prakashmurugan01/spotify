import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "./PlansSection1.css";

const PlansSection = () => {
  return (
    <section className="plans-section py-5 text-white">
      <div className="container">
        <div className="row g-4 justify-content-center">

          {/* Individual Plan */}
          <div className="col-md-4">
            <div className="card plan-card h-100">
              <div className="badge bg-pink price-badge">₹139 for 3 months</div>
              <div className="card-body">
                <h6 className="text-muted">Premium</h6>
                <h3 className="fw-bold text-pink">Individual</h3>
                <p className="fw-bold">₹139 for 3 months</p>
                <p className="text-muted">₹139/month after</p>
                <ul className="list-unstyled">
                  <li>• 1 Premium account</li>
                  <li>• Cancel anytime</li>
                  <li>• Subscribe or one-time payment</li>
                </ul>
                <button className="btn btn-pink w-100 mb-3">
                  Try 3 months for ₹139
                </button>
                <button className="btn btn-outline-light w-100">
                  One-time payment
                </button>
              </div>
            </div>
          </div>

          {/* Family Plan */}
          <div className="col-md-4">
            <div className="card plan-card h-100">
              <div className="badge bg-blue price-badge">₹229 for 2 months</div>
              <div className="card-body">
                <h6 className="text-muted">Premium</h6>
                <h3 className="fw-bold text-blue">Family</h3>
                <p className="fw-bold">₹229 for 2 months</p>
                <p className="text-muted">₹229/month after</p>
                <ul className="list-unstyled">
                  <li>• Up to 6 Premium accounts</li>
                  <li>• Control content marked as explicit</li>
                  <li>• Cancel anytime</li>
                  <li>• Subscribe or one-time payment</li>
                </ul>
                <button className="btn btn-blue w-100 mb-3">
                  Try 2 months for ₹229
                </button>
                <button className="btn btn-outline-light w-100">
                  One-time payment
                </button>
              </div>
            </div>
          </div>

          {/* Duo Plan */}
          <div className="col-md-4">
            <div className="card plan-card h-100">
              <div className="badge bg-yellow price-badge">₹179 for 2 months</div>
              <div className="card-body">
                <h6 className="text-muted">Premium</h6>
                <h3 className="fw-bold text-yellow">Duo</h3>
                <p className="fw-bold">₹179 for 2 months</p>
                <p className="text-muted">₹179/month after</p>
                <ul className="list-unstyled">
                  <li>• 2 Premium accounts</li>
                  <li>• Cancel anytime</li>
                  <li>• Subscribe or one-time payment</li>
                </ul>
                <button className="btn btn-yellow w-100 mb-3">
                  Try 2 months for ₹179
                </button>
                <button className="btn btn-outline-light w-100">
                  One-time payment
                </button>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default PlansSection;
