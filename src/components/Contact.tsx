import { MdArrowOutward, MdCopyright } from "react-icons/md";
import "./styles/Contact.css";

const Contact = () => {
  return (
    <div className="contact-section section-container" id="contact">
      <div className="contact-container">
        <h3>Contact</h3>
        <div className="contact-flex">
          <div className="contact-box">
            <h4>Book a Call</h4>
            <p><a href="https://calendly.com/abdullah-brandmanager/30min" target="_blank" rel="noreferrer" data-cursor="disable">Calendly — Free 30min Strategy Call</a></p>
            <h4>Email</h4>
            <p><a href="mailto:abdul.brandmanager@gmail.com" data-cursor="disable">abdul.brandmanager@gmail.com</a></p>
            <h4>Experience</h4>
            <p>8+ Years · 70+ Brands · 10+ Marketplaces</p>
          </div>
          <div className="contact-box">
            <h4>Connect</h4>
            <a href="https://calendly.com/abdullah-brandmanager/30min" target="_blank" rel="noreferrer" data-cursor="disable" className="contact-social">Book Strategy Call <MdArrowOutward /></a>
            <a href="https://www.linkedin.com/in/abdullah-brandmanager" target="_blank" rel="noreferrer" data-cursor="disable" className="contact-social">LinkedIn <MdArrowOutward /></a>
            <a href="https://www.upwork.com" target="_blank" rel="noreferrer" data-cursor="disable" className="contact-social">Upwork Profile <MdArrowOutward /></a>
            <a href="mailto:abdul.brandmanager@gmail.com" data-cursor="disable" className="contact-social">Email Me <MdArrowOutward /></a>
          </div>
          <div className="contact-box">
            <h2>E-Commerce Brand Manager <br /> <span>Abdullah</span></h2>
            <h5><MdCopyright /> 2026 · abdullah.fyi</h5>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;