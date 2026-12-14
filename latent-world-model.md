---
layout: default
title: "World Models for Robot Navigation: Related Research"
wide: true
---

<header class="pp-hero pp-accent--nav">
  <h1>World Models for Robot Navigation: Related Research</h1>
  <div class="pp-pills">
    <span class="status status--prep">In preparation</span>
    <span class="tag-chip tag-chip--role">× AlphaZ</span>
  </div>
  <p class="pp-blind">Paper in preparation; shown here by high-level description only.</p>
</header>


<section class="pp-section pp-accent--nav" id="summary">
  <div class="pp-head"><h2>Summary</h2></div>
  <p>Latent world models learn to imagine what a robot will see next, given its action, so that a planner can compare candidate actions before moving. This work, done with AlphaZ Robotics, studies whether the imagined future really responds to the commanded action in visual navigation.</p>
  <p>It compares world-model designs with an independent evaluation method and with closed-loop navigation in Isaac Sim.</p>
</section>

<section class="pp-section pp-accent--nav" id="motivation">
  <div class="pp-head"><h2>Motivation</h2></div>
  <p>In navigation the robot is not in its own camera view, so the action shows up only indirectly through camera motion, and the recent frames already reveal where the robot is heading.</p>
  <p>A model can therefore reach a low prediction error while paying little attention to its action input, which makes it unreliable for planning. Standard training metrics cannot tell these cases apart.</p>
</section>

<section class="pp-section pp-accent--nav" id="highlights">
  <div class="pp-head"><h2>Highlights</h2></div>
  <div class="pp-stats pp-stats--text">
    <div class="pp-stat"><strong>Prediction error is not enough</strong><span>Models that look equally good on prediction error can behave very differently when a planner uses them.</span></div>
    <div class="pp-stat"><strong>Independent evaluation method</strong><span>Measures how strongly the imagined future depends on the action, separately from training.</span></div>
    <div class="pp-stat"><strong>Closed-loop navigation</strong><span>Evaluated in Isaac-Sim navigation scenes.</span></div>
  </div>
</section>

<section class="pp-section pp-accent--nav pp-soon">
  <p>More details will be provided soon (paper in preparation).</p>
</section>

<p class="pp-back"><a href="projects.html#navigation">&larr; Back to Projects map</a></p>
