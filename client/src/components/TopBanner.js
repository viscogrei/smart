import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faWhatsapp } from "@fortawesome/free-brands-svg-icons";

const TopBanner = () => {
  return (
    <div className="banner w-100 py-2">
      <div className="container d-flex flex-column flex-md-row justify-content-between align-items-center gap-2">
        <span>Federal Republic of Nigeria • Chambers & Court Practice</span>
        <div className="d-flex align-items-center gap-3">
          <a className="banner-phone" href="tel:+2349067589996"><FontAwesomeIcon icon={faWhatsapp} aria-hidden="true" />+234 9067589996</a>
          <a href="mailto:smartgreen@gmail.com">smartgreen@gmail.com</a>
        </div>
      </div>
    </div>
  );
};

export default TopBanner;
