import "./styles/style.css";

const services = [
  {
    title: "Legal & Compliance",
    desc: "Company registration and legal support."
  },
  {
    title: "Marketing & Branding",
    desc: "Build your brand and customer reach."
  },
  {
    title: "IT & Web Solutions",
    desc: "Websites, apps and automation."
  },
  {
    title: "Financial & Taxation",
    desc: "Accounting and financial planning."
  }
];

function Services() {
  return (
    <section className="services">

      <div className="container">

        <div className="section-title">
          <span>OUR SERVICES</span>

          <h2>
            Everything Your Business Needs
          </h2>
        </div>

        <div className="services-grid">

          {services.map((item, index) => (
            <div className="service-card" key={index}>

              <h3>{item.title}</h3>

              <p>{item.desc}</p>

            </div>
          ))}

        </div>

      </div>

    </section>
  );
}

export default Services;