---
layout: default
title: "Policy Input Design for Learned Tracking Control: Related Research"
wide: true
---

<header class="pp-hero pp-accent--obs">
  <h1>Policy Input Design for Learned Tracking Control: Related Research</h1>
  <div class="pp-pills">
    <span class="status status--prep">In preparation</span>
  </div>
  <p class="pp-blind">Paper in preparation; shown here by high-level description only.</p>
</header>


<section class="pp-section pp-accent--obs" id="summary">
  <div class="pp-head"><h2>Summary</h2></div>
  <p>Learned tracking policies usually observe the command and the measured state, and are left to work out on their own how far they are from the target. This work studies what changes when the policy input is designed around the quantity that matters for tracking, and how much that single input-design choice is worth.</p>
  <p>It is tested with matched comparisons in Isaac Lab on several legged robots, on flat and rough terrain, and on a manipulation task.</p>
</section>

<section class="pp-section pp-accent--obs" id="motivation">
  <div class="pp-head"><h2>Motivation</h2></div>
  <p>Rewards and network architectures get most of the attention in robot learning, while the observation vector is usually inherited from convention.</p>
  <p>If the network has to reconstruct the deviation from noisy observations under a delayed reward, it spends capacity that could go to the control law itself. That cost should matter most for small networks, which are the ones deployed on embedded hardware.</p>
</section>

<section class="pp-section pp-accent--obs" id="highlights">
  <div class="pp-head"><h2>Highlights</h2></div>
  <div class="pp-stats pp-stats--text">
    <div class="pp-stat"><strong>Lower tracking error</strong><span>Consistently lower tracking error across the robots and terrains tested.</span></div>
    <div class="pp-stat"><strong>Smaller networks, same performance</strong><span>A much smaller network matches a larger baseline.</span></div>
    <div class="pp-stat"><strong>Works across tasks</strong><span>Tested on several legged robots and a manipulation task.</span></div>
    <div class="pp-stat"><strong>Near-free change</strong><span>No architectural change and negligible extra cost.</span></div>
  </div>
</section>

<section class="pp-section pp-accent--obs pp-soon">
  <p>More details will be provided soon (paper in preparation).</p>
</section>

<p class="pp-back"><a href="projects.html#observation">&larr; Back to Projects map</a></p>
