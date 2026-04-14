function Hero({ count, inc, decr, reset }) {
  return (
    <section className="hero">
      <div className="hero-container">
        <h1
          className="count"
          style={{
            color: count > 0 ? "green" : count === 0 ? "gray" : "red",
          }}
        >
          {count}
        </h1>
        <button onClick={inc}>inc</button>
        <button onClick={decr}>decr</button>
        <button onClick={reset}>reset</button>
      </div>
    </section>
  );
}

export default Hero;
