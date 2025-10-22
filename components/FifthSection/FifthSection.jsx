import React from "react";
import appleTV from "../../src/assets/images/icons/apple-tv-logo.png";
import servantLogo from "../../src/assets/images/icons/servant-logo.png";
function FifthSection() {
  return (
    <div>
      <section className="container-fluid">
        <div className="row">
          <div className="col-md fivth-left-bg-image Common-property pt-5 mb-3 mt-3 me-md-3 mt-md-0">
            <div className="d-flex flex-column  align-items-center">
              <div>
                <img src={appleTV} alt="" />
              </div>
              <div className="servant-logo">
                <img src={servantLogo} alt="" />
              </div>
              <div>
                <a href="#">
                  Watch the trailer<span className="play-icon">&#9654;</span>
                </a>
              </div>
            </div>
          </div>

          <div className="col-md fivth-right-bg-image common-property-2 pt-5 mb-3 mt-md-0">
            <div className="d-flex flex-column  align-items-center">
              <div>
                <h2 className="text-white fw-bold">AirPods Pro</h2>
              </div>
              <div>
                <p className="text-white">Magic like you’ve never heard.</p>
              </div>
              <div>
                <ul className="list-unstyled d-flex gap-3">
                  <li>
                    <a className="text-decoration-none" href="#">
                      Learn more &#x276F;
                    </a>
                  </li>
                  <li>
                    <a className="text-decoration-none" href="#">
                      Buy &#x276F;
                    </a>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default FifthSection;
