import { Meta, Title } from '@solidjs/meta';

export default function Page() {
  return (
    <>
      <Title>{"Fees | Merrow & Lisle Private Real Estate"}</Title>
      <Meta name="description" content={"Merrow & Lisle publishes its fees: Buyer Search at 2 percent, Private Treaty at 1.9 percent, Signature Listing at 2.5 percent and Estate Mandate at 2.9 percent, all paid at closing."} />
<main id="main">
    <section class="page-hero">
      <div class="container page-hero-grid">
        <div>
          <p class="kicker">Fees</p>
          <h1>Our fees, <span class="accent">stated plainly.</span></h1>
        </div>
        <div>
          <p class="lead">Four mandates, each a single published rate. Nothing up front, no marketing invoices, no negotiating the fee down by negotiating the work down.</p>
          <div class="fee-toggle" role="group" aria-label="Show fees">
            <button type="button" data-fee-view="rate" aria-pressed="true">As a rate</button>{' '}
            <button type="button" data-fee-view="sample" aria-pressed="false">On a $6.5M sale</button>
          </div>
          <p class="fee-note">$6.5M is our median sale price in 2025.</p>
        </div>
      </div>
    </section>

    <section class="section" aria-labelledby="mandates-title">
      <div class="container">
        <h2 id="mandates-title" class="sr-only">The four mandates</h2>
        <div class="plans">
          <article class="plan">
            <h3>Buyer Search</h3>
            <p class="plan-for">For buyers who know the house they want, listed or not.</p>
            <p class="plan-price" data-rate="2%" data-sample="$130,000">2%</p>
            <p class="plan-unit" data-unit-rate="of the purchase price, after a $12,500 retainer" data-unit-sample="on a $6.5M purchase, less the $12,500 retainer">of the purchase price, after a $12,500 retainer</p>
            <ul>
              <li>Retainer credited in full at closing</li>
              <li>Search across listed and unlisted houses</li>
              <li>Survey, inspection and zoning review</li>
              <li>Negotiation led by a principal</li>
            </ul>
            <a class="btn btn-ghost" href="/contact/">Start a search</a>
          </article>

          <article class="plan">
            <h3>Private Treaty</h3>
            <p class="plan-for">For sellers who would rather the house never appear online.</p>
            <p class="plan-price" data-rate="1.9%" data-sample="$123,500">1.9%</p>
            <p class="plan-unit" data-unit-rate="of the sale price, paid at closing" data-unit-sample="on a $6.5M sale, paid at closing">of the sale price, paid at closing</p>
            <ul>
              <li>Offered to a named list of vetted buyers</li>
              <li>Viewings by appointment, always accompanied</li>
              <li>Confidentiality letter from every party</li>
              <li>Private dossier and floor plans</li>
            </ul>
            <a class="btn btn-ghost" href="/contact/">Enquire privately</a>
          </article>

          <article class="plan plan-featured">
            <span class="badge">Chosen by most sellers</span>
            <h3>Signature Listing</h3>
            <p class="plan-for">The full campaign, for a house that deserves to be seen.</p>
            <p class="plan-price" data-rate="2.5%" data-sample="$162,500">2.5%</p>
            <p class="plan-unit" data-unit-rate="of the sale price, paid at closing" data-unit-sample="on a $6.5M sale, paid at closing">of the sale price, paid at closing</p>
            <ul>
              <li>Everything in Private Treaty, first</li>
              <li>Film and photography by our studio</li>
              <li>Preparation crew: paint, styling, gardens</li>
              <li>Printed house book and broker previews</li>
              <li>Public listing and MLS syndication</li>
            </ul>
            <a class="btn btn-champagne" href="/contact/">Book a valuation</a>
          </article>

          <article class="plan">
            <h3>Estate Mandate</h3>
            <p class="plan-for">For estates, trusts, and sales of more than one parcel.</p>
            <p class="plan-price" data-rate="2.9%" data-sample="$188,500">2.9%</p>
            <p class="plan-unit" data-unit-rate="of the sale price, paid at closing" data-unit-sample="on a $6.5M sale, paid at closing">of the sale price, paid at closing</p>
            <ul>
              <li>Everything in Signature Listing</li>
              <li>Coordination with counsel and trustees</li>
              <li>Contents, art and archive referrals</li>
              <li>International buyer syndication</li>
              <li>Monthly written report to the estate</li>
            </ul>
            <a class="btn btn-ghost" href="/contact/">Speak with Julian</a>
          </article>
        </div>
      </div>
    </section>

    <section class="section band-stone" aria-labelledby="compare-title">
      <div class="container">
        <div class="section-head">
          <div>
            <p class="kicker">Side by side</p>
            <h2 id="compare-title">What each mandate includes</h2>
          </div>
          <p class="muted">Every mandate is run by one named principal, start to close. The difference is how widely, and how loudly, the house is offered.</p>
        </div>
        <div class="table-wrap">
          <table class="compare">
            <caption>Fees are paid at closing from the proceeds of sale, except the Buyer Search retainer.</caption>
            <thead>
              <tr>
                <th scope="col"><span class="sr-only">Included</span></th>
                <th scope="col">Buyer Search</th>
                <th scope="col">Private Treaty</th>
                <th scope="col" class="col-featured">Signature Listing</th>
                <th scope="col">Estate Mandate</th>
              </tr>
            </thead>
            <tbody>
              <tr><th scope="row">Fee</th><td>2% + retainer</td><td>1.9%</td><td class="col-featured">2.5%</td><td>2.9%</td></tr>
              <tr><th scope="row">Named principal, start to close</th><td class="yes">Yes</td><td class="yes">Yes</td><td class="col-featured yes">Yes</td><td class="yes">Yes</td></tr>
              <tr><th scope="row">Vetted private buyer list</th><td class="no">n/a</td><td class="yes">Yes</td><td class="col-featured yes">Yes</td><td class="yes">Yes</td></tr>
              <tr><th scope="row">Film and photography by our studio</th><td class="no">No</td><td>Stills only</td><td class="col-featured yes">Yes</td><td class="yes">Yes</td></tr>
              <tr><th scope="row">Preparation crew</th><td class="no">No</td><td class="no">On request</td><td class="col-featured yes">Yes</td><td class="yes">Yes</td></tr>
              <tr><th scope="row">Public listing and MLS</th><td class="no">n/a</td><td class="no">No</td><td class="col-featured yes">Yes</td><td class="yes">Yes</td></tr>
              <tr><th scope="row">International syndication</th><td class="no">n/a</td><td class="no">No</td><td class="col-featured no">On request</td><td class="yes">Yes</td></tr>
              <tr><th scope="row">Counsel and trustee coordination</th><td class="no">No</td><td class="no">No</td><td class="col-featured no">No</td><td class="yes">Yes</td></tr>
              <tr><th scope="row">Minimum term</th><td>90 days</td><td>90 days</td><td class="col-featured">120 days</td><td>180 days</td></tr>
            </tbody>
          </table>
        </div>
      </div>
    </section>

    <section class="section" aria-labelledby="plain-title">
      <div class="container">
        <div class="section-head">
          <div>
            <p class="kicker">Also plain</p>
            <h2 id="plain-title">Three things we put in writing</h2>
          </div>
        </div>
        <div class="notes">
          <div class="note"><h3>Nothing up front</h3><p>Film, print, staging and the preparation crew are paid from our fee at closing. If the house does not sell, you owe us nothing for them.</p></div>
          <div class="note"><h3>Buyer-agent pay, separately</h3><p>Any offer of compensation to a buyer's agent is your decision, agreed in writing before launch and never folded into our rate.</p></div>
          <div class="note"><h3>Leave after the term</h3><p>After the minimum term, you may end the mandate with fourteen days' notice. There is no withdrawal fee.</p></div>
        </div>

        <div class="section-head section-head-spaced">
          <div>
            <p class="kicker">Questions</p>
            <h2 id="faq-title">Asked most often</h2>
          </div>
        </div>
        <div class="faq">
          <details>
            <summary>Why publish fees at all?</summary>
            <p>Because the fee is the first thing every seller wants to know and the last thing most brokerages will say. A published rate means the conversation is about your house, not about us.</p>
          </details>
          <details>
            <summary>Is the fee negotiable?</summary>
            <p>No. We would rather hold one fair rate for everyone than quietly discount it for some. What we will do is recommend a smaller mandate if a smaller one fits.</p>
          </details>
          <details>
            <summary>Can a private treaty sale become a public listing?</summary>
            <p>Yes. If the right buyer is not on our list after the first thirty days, we can move to a Signature Listing. The rate changes only if you decide to go public.</p>
          </details>
          <details>
            <summary>What does the buyer retainer pay for?</summary>
            <p>A principal's time on your search: tours, research on unlisted houses, and outreach to owners. The full $12,500 is credited against our fee when you close.</p>
          </details>
          <details>
            <summary>Who pays for staging and photography?</summary>
            <p>We do, out of the fee. Sellers never see a separate invoice for marketing, and never pay for it if the house does not sell.</p>
          </details>
          <details>
            <summary>Do you work outside Greenwich, Darien and Westport?</summary>
            <p>We also represent houses in New Canaan, Rye and Bedford. Beyond that, we will refer you to a broker we trust and say so plainly.</p>
          </details>
        </div>
      </div>
    </section>

    <section class="section band-stone" aria-labelledby="fees-cta-title">
      <div class="container cta-grid">
        <div>
          <p class="kicker">Next step</p>
          <h2 id="fees-cta-title">Start with a valuation, <span class="accent">not a contract.</span></h2>
          <p class="lead">A written opinion of value within ten working days, and a recommendation on which mandate fits the house.</p>
        </div>
        <div class="btn-row">
          <a class="btn btn-primary" href="/contact/">Request a valuation</a>{' '}
          <a class="btn btn-ghost" href="/about/">Meet the principals</a>
        </div>
      </div>
    </section>
  </main>
    </>
  );
}
