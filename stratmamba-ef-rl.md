---
layout: default
title: "Stateful Dual-Stream Locomotion Policy"
wide: true
---

<header class="pp-hero pp-accent--loc">
  <h1>Stateful Dual-Stream Locomotion Policy</h1>
  <div class="pp-pills">
    <span class="tag-chip tag-chip--dissertation">Dissertation work</span>
  </div>
</header>


<section class="pp-section pp-accent--loc" id="summary">
  <div class="pp-head"><h2>Summary</h2></div>
  <p>This work combines two earlier ideas in one locomotion policy. It takes the two-stream design of <a href="stratmamba.html">StratMamba</a>, first developed for LiDAR navigation, and uses it as the actor of a torque-controlled quadruped: a strategic stream receives only the command and the tracking error, while a reactive stream processes the full observation for balance and contact.</p>
  <p>Both streams keep a state from one control step to the next, and the actor has the same number of parameters as the feedforward baseline.</p>
</section>

<section class="pp-section pp-accent--loc" id="motivation">
  <div class="pp-head"><h2>Motivation</h2></div>
  <p>Giving a policy the tracking error as an input can help, but the benefit varies between training runs, because the error is only a few of many inputs to a network that must also keep the robot balanced at 1&nbsp;kHz.</p>
  <p>This work asks whether the error is used better when it gets its own dedicated pathway.</p>
</section>

<section class="pp-section pp-accent--loc" id="highlights">
  <div class="pp-head"><h2>Highlights</h2></div>
  <div class="pp-stats pp-stats--text">
    <div class="pp-stat"><strong>Lower tracking error</strong><span>Lower tracking error than feedforward policies.</span></div>
    <div class="pp-stat"><strong>Dedicated error pathway</strong><span>A dedicated pathway for the command and the tracking error.</span></div>
    <div class="pp-stat"><strong>More consistent training</strong><span>More consistent across training runs.</span></div>
    <div class="pp-stat"><strong>Same size</strong><span>Same parameter count as the feedforward actor.</span></div>
  </div>
</section>

<section class="pp-section pp-accent--loc pp-soon">
  <p>Not yet public. More details will be provided with the dissertation.</p>
</section>

<p class="pp-back"><a href="projects.html#locomotion">&larr; Back to Projects map</a></p>
