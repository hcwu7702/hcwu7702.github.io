---
layout: default
title: "PreCoNet"
wide: true
---

<header class="pp-hero pp-accent--est">
  <h1>PreCoNet</h1>
  <p class="pp-tagline">A Kalman-filter-inspired predictor–corrector state estimator for legged robots</p>
  <div class="pp-pills">
    <span class="status status--prep">In preparation</span>
    <span class="tag-chip tag-chip--dissertation">Dissertation work</span>
  </div>
</header>

<figure class="pp-fig kf-pair">
  <div class="kf-row">
    <svg viewBox="0 0 300 250" role="img" aria-label="Kalman filter" xmlns="http://www.w3.org/2000/svg">
      <defs><marker id="mf4f4f4" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="#333"/></marker></defs>
      <g font-family="system-ui, sans-serif" text-anchor="middle">
        <rect x="2" y="2" width="296" height="246" rx="14" fill="#f4f4f4" stroke="#888" stroke-width="1.6"/>
        <text x="150" y="28" font-size="15" font-weight="700" fill="#333">Kalman filter</text>
        <rect x="30" y="44" width="200" height="54" rx="10" fill="#fff" stroke="#888" stroke-width="1.4"/>
        <text x="130" y="67" font-size="13.5" font-weight="700" fill="#333">Predict</text>
        <text x="130" y="86" font-size="11.5" fill="#555">process model, every step</text>
        <rect x="30" y="150" width="200" height="54" rx="10" fill="#fff" stroke="#888" stroke-width="1.4"/>
        <text x="130" y="173" font-size="13.5" font-weight="700" fill="#333">Correct</text>
        <text x="130" y="192" font-size="11.5" fill="#555">measurement update</text>
        <line x1="100" y1="100" x2="100" y2="146" stroke="#333" stroke-width="1.7" marker-end="url(#mf4f4f4)"/>
        <polyline points="160,148 160,124 160,102" fill="none" stroke="#333" stroke-width="1.7" stroke-dasharray="4 3" marker-end="url(#mf4f4f4)"/>
        <text x="64" y="128" font-size="10.5" fill="#555">state</text>
        <text x="64" y="140" font-size="10.5" fill="#555">estimate</text>
        <text x="200" y="128" font-size="10.5" fill="#555">updated</text>
        <text x="200" y="140" font-size="10.5" fill="#555">state</text>
        <line x1="290" y1="177" x2="234" y2="177" stroke="#333" stroke-width="1.7" marker-end="url(#mf4f4f4)"/>
        <text x="266" y="150" font-size="10.5" fill="#555">sensor</text>
        <text x="266" y="163" font-size="10.5" fill="#555">reading</text>
        <text x="150" y="236" font-size="11.5" font-weight="600" fill="#333">state estimate</text>
      </g>
    </svg>
    <div class="kf-arrow" aria-hidden="true"><span>inspires</span>&#10132;</div>
    <svg viewBox="0 0 300 250" role="img" aria-label="Ours: PreCoNet" xmlns="http://www.w3.org/2000/svg">
      <defs><marker id="mf3edf8" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="#333"/></marker></defs>
      <g font-family="system-ui, sans-serif" text-anchor="middle">
        <rect x="2" y="2" width="296" height="246" rx="14" fill="#f3edf8" stroke="#7d5aa6" stroke-width="1.6"/>
        <text x="150" y="28" font-size="15" font-weight="700" fill="#4e3570">Ours: PreCoNet</text>
        <rect x="30" y="44" width="200" height="54" rx="10" fill="#fff" stroke="#7d5aa6" stroke-width="1.4"/>
        <text x="130" y="67" font-size="13.5" font-weight="700" fill="#4e3570">Learned predictor</text>
        <text x="130" y="86" font-size="11.5" fill="#555">every 1 kHz step · joint torque</text>
        <rect x="30" y="150" width="200" height="54" rx="10" fill="#fff" stroke="#7d5aa6" stroke-width="1.4"/>
        <text x="130" y="173" font-size="13.5" font-weight="700" fill="#4e3570">Learned corrector</text>
        <text x="130" y="192" font-size="11.5" fill="#555">when a sensor reading arrives</text>
        <line x1="100" y1="100" x2="100" y2="146" stroke="#333" stroke-width="1.7" marker-end="url(#mf3edf8)"/>
        <polyline points="160,148 160,124 160,102" fill="none" stroke="#333" stroke-width="1.7" stroke-dasharray="4 3" marker-end="url(#mf3edf8)"/>
        <text x="64" y="128" font-size="10.5" fill="#555">state</text>
        <text x="64" y="140" font-size="10.5" fill="#555">estimate</text>
        <text x="200" y="128" font-size="10.5" fill="#555">updated</text>
        <text x="200" y="140" font-size="10.5" fill="#555">state</text>
        <line x1="290" y1="177" x2="234" y2="177" stroke="#333" stroke-width="1.7" marker-end="url(#mf3edf8)"/>
        <text x="266" y="150" font-size="10.5" fill="#555">sensor</text>
        <text x="266" y="163" font-size="10.5" fill="#555">reading</text>
        <text x="150" y="236" font-size="11.5" font-weight="600" fill="#4e3570">velocity estimate to the policy</text>
      </g>
    </svg>
  </div>
  <figcaption>Kalman filter structure (left) and our learned predictor–corrector (right)</figcaption>
</figure>

<section class="pp-section pp-accent--est" id="summary">
  <div class="pp-head"><h2>Summary</h2></div>
  <p>PreCoNet is a learned state estimator for quadruped locomotion that follows the predict-then-correct structure of a Kalman filter. A predictor carries the state estimate forward at every step of the 1&nbsp;kHz control loop, and a corrector updates it whenever a new sensor reading arrives, which separates the robot's dynamics from its sensing.</p>
  <p>It supplies the base velocity that a torque-level policy needs and is trained together with that policy in massively parallel simulation.</p>
</section>

<section class="pp-section pp-accent--est" id="motivation">
  <div class="pp-head"><h2>Motivation</h2></div>
  <p>Locomotion policies are trained with the true base velocity, but no onboard sensor measures it, so on hardware it has to be estimated. Sensors also arrive at different rates, slower than a 1&nbsp;kHz torque policy runs.</p>
  <p>My <a href="learned-state-estimation.html">earlier study of learned estimators</a> showed that an estimator should run faster than the policy and be trained with perturbed previous estimates; PreCoNet builds on those findings.</p>
</section>

<section class="pp-section pp-accent--est" id="highlights">
  <div class="pp-head"><h2>Highlights</h2></div>
  <div class="pp-stats pp-stats--text">
    <div class="pp-stat"><strong>Predict, then correct</strong><span>Kalman-filter structure with learned components.</span></div>
    <div class="pp-stat"><strong>Runs at the control rate</strong><span>An estimate at every 1&nbsp;kHz step, even between sensor readings.</span></div>
    <div class="pp-stat"><strong>Handles multirate sensors</strong><span>Corrects whenever a reading arrives.</span></div>
    <div class="pp-stat"><strong>Trained with the policy</strong><span>Co-trained in massively parallel simulation.</span></div>
  </div>
</section>

<section class="pp-section pp-accent--est pp-soon">
  <p>In preparation. More details will be provided soon.</p>
</section>

<p class="pp-back"><a href="projects.html#estimation">&larr; Back to Projects map</a></p>
