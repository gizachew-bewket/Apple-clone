import mac_laptop from "../../src/assets/images/home/mac-laptop.jpg";
function FirstSection() {
  return (
    <div>
      <div className="top-100">
        {/* <!-- first highlight --> */}
        <div className="container-fluid">
          {/* <!-- <p>This is where you implement your code</p> --> */}
          <div className="d-flex flex-column  align-items-center mb-3 pt-5 first-hl">
            <div>
              <p className="text-muted">16-inch model</p>
            </div>
            <div>
              <h1 className="fw-bold">MacBook Pro</h1>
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
                    {" "}
                    Buy &#x276F;
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <img src={mac_laptop} alt="mac-laptop" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default FirstSection;
