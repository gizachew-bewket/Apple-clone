import Ipadelogo from "../../src/assets/images/icons/new-ipad-logo.png";
function SixthSection() {
  return (
    <div>
      <section className="container-fluid">
        <div className="row">
          <div className="col-md sixth-left-bg-image common-property-2 mb-3 me-md-3 pt-5">
            <div className="d-flex flex-column  align-items-center">
              <div className="text-muted">
                <p>16-inch model</p>
              </div>
              <div>
                <h2 className="fw-bold">MacBook Pro</h2>
              </div>
              <div>
                <p>The best for the brightest.</p>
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

          <div className="col-md sixth-right-bg-image common-property-2 mb-3 pt-5">
            <div className="d-flex flex-column  align-items-center">
              <div>
                <img src={Ipadelogo} alt="" />
              </div>
              <div>
                <p>Like a computer. Unlike any computer.</p>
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

export default SixthSection