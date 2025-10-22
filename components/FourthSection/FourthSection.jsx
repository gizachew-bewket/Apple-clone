
import appleCard from "../../src/assets/images/icons/apple-card-logo.png";    
function FourthSection() {
  return (
    <div>
      <section className="container-fluid bg-color">
        <div className="row">
          <div className="col-md fourth-left-bg-image mb-3 me-md-3 pt-5 Common-property">
            <div className="d-flex flex-column  align-items-center">
              <div>
                <img src="images/icons/watch-series5-logo.png" alt="" />
              </div>
              <div>
                <p className="mb-0">With the new Always-On Retina display. </p>
                <p>You’ve never seen a watch like this.</p>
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

          <div className="col-md fourth-right-bg-image Common-property">
            <div className="d-flex flex-column  align-items-center mb-3 pt-5">
              <div>
                <img src={appleCard} alt="" />
              </div>
              <div>
                <p className="mb-0">Get 3% Daily Cash on purchases Card.</p>
                <p> from Apple using Apple</p>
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

export default FourthSection;
