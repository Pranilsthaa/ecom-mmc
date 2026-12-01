import ResinProcessVideo from "./resin-process-video";

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="shop-process" aria-labelledby="process-title">
      <div className="shop-wrap shop-process-inner">
        <h2 id="process-title">From memory to keepsake</h2>
        <div className="shop-process-content">
          <figure className="shop-process-film">
            <ResinProcessVideo />
            <figcaption id="resin-process-description">
              A photo goes into a translucent mold, clear resin is poured, and glitter falls around the print.
              The animation jumps ahead to show the finished piece after curing.
            </figcaption>
          </figure>
          <ol aria-label="How to request a keepsake">
            <li><h3>Choose your piece</h3><p>Pick a frame or flower keepsake.</p></li>
            <li><h3>Review your request</h3><p>Review your choices and open the email draft.</p></li>
            <li><h3>Send it for a quote</h3><p>Send it to ask about pricing, timing, and shipping.</p></li>
          </ol>
        </div>
      </div>
    </section>
  );
}
