---
layout: default
title: "Torque-Based AMP Locomotion"
wide: true
---

<header class="pp-hero pp-accent--loc">
  <h1>Torque-Based AMP Locomotion</h1>
  <div class="pp-pills">
    <span class="tag-chip tag-chip--dissertation">Dissertation work</span>
  </div>
</header>


<section class="pp-section pp-accent--loc" id="summary">
  <div class="pp-head"><h2>Summary</h2></div>
  <p>A training recipe for a quadruped policy that outputs joint torques directly at 1&nbsp;kHz on a Unitree Go1 in Isaac Lab. The walking style is learned from reference clips through an adversarial motion prior (AMP), so the task reward only has to ask for velocity tracking.</p>
  <p>The reference clips come from a position-controlled teacher policy, and the torque student learns a gait that closely resembles its teacher. This recipe is the shared base for the rest of my dissertation work.</p>
</section>

<section class="pp-section pp-accent--loc" id="motivation">
  <div class="pp-head"><h2>Motivation</h2></div>
  <p>A torque policy acts on the motors with nothing in between, so the result depends on the policy alone and not on the gains of a position loop.</p>
  <p>The cost is that a torque policy trained only on a tracking reward does not learn a usable gait, and the usual fix is a hand-tuned posture reward that ends up dictating the gait. This work removes that term and lets a motion prior provide the style instead.</p>
</section>

<section class="pp-section pp-accent--loc" id="highlights">
  <div class="pp-head"><h2>Highlights</h2></div>
  <div class="pp-stats pp-stats--text">
    <div class="pp-stat"><strong>1&nbsp;kHz torque control</strong><span>The policy outputs all 12 joint torques directly, with no position loop in between.</span></div>
    <div class="pp-stat"><strong>Style from a motion prior</strong><span>A natural gait without hand-tuned posture rewards; the task reward is velocity tracking only.</span></div>
    <div class="pp-stat"><strong>Position teacher, torque student</strong><span>Clips from a 50&nbsp;Hz position-controlled teacher train a 1&nbsp;kHz torque policy.</span></div>
    <div class="pp-stat"><strong>Reused across projects</strong><span>The same recipe supports a gait-commanded policy and the <a href="isaacsim-tools.html#gait-energy">gait energy study</a>.</span></div>
  </div>
</section>

<section class="pp-section pp-accent--loc pp-soon">
  <p>Not yet public. More details will be provided with the dissertation.</p>
</section>

<p class="pp-back"><a href="projects.html#locomotion">&larr; Back to Projects map</a></p>
