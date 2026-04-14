import { portfolio } from "./data";

export default function Portfolio() {
  return (
    <section className="portfolio">
      <h2 className="title">My Portfolio</h2>

      <div className="grid">
        {portfolio.map((item) => (
          <div className="card" key={item.id}>
            <img src={item.image} alt={item.title} />

            <div className="content">
              <h3>{item.title}</h3>
              <p>{item.description}</p>

              <a href={item.link} target="_blank" rel="noreferrer">
                Visit Link →
              </a>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}