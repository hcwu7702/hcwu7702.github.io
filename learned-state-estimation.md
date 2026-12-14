---
layout: default
title: "Learned State Estimation for Legged Robots"
wide: true
---

<header class="pp-hero pp-accent--est">
  <h1>Learned State Estimation for Legged Robots: Rate, Feedback, and Noise</h1>
  <p class="pp-paper">A Controlled Study of Learned State Estimators under Various Rate, Feedback, and Noise Conditions for Legged Locomotion</p>
  <p class="pp-authors">H.-C. Wu, M. Saberi, K. Sinaei, D. Ebeigbe</p>
  <div class="pp-pills">
    <span class="status status--review">Under review</span>
    <span class="tag-chip tag-chip--venue">L4DC 2027</span>
  </div>
</header>

<figure class="pp-fig">
  <img class="zoomable" src="assets/img/keyvisual/estimation_overview_v2.jpg" alt="Study overview: estimators trained with different data rates and feedback settings, next to controlled robot learning with massively parallel RL on a Unitree Go1">
</figure>

<section class="pp-section pp-accent--est" id="summary">
  <div class="pp-head"><h2>Summary</h2></div>
  <p>A controlled study of learned velocity estimators for a Unitree Go1, co-trained with a 50&nbsp;Hz locomotion policy in massively parallel simulation. The study varies one factor at a time: how fast the estimator runs (50, 250, 500&nbsp;Hz), whether it feeds back its previous estimate, and whether that feedback is perturbed with noise during training.</p>
  <p>Estimators are scored on replayed simulation data, in closed-loop simulation, and on real Go1 logs with motion-capture ground truth.</p>
</section>

<section class="pp-section pp-accent--est" id="motivation">
  <div class="pp-head"><h2>Motivation</h2></div>
  <p>Learned locomotion policies need quantities such as base linear velocity that cannot be measured directly on the robot, so the estimator sits inside the control loop and its error becomes the policy's observation noise.</p>
  <p>The common design is a memoryless network queried once per policy step, although the IMU and encoders deliver data much faster, and a classical recursive estimator would reuse its previous estimate. These three choices (rate, feedback, and how the feedback path is trained) are rarely isolated, so it is unclear which one actually helps.</p>
</section>

<section class="pp-section pp-accent--est" id="results">
  <div class="pp-head"><h2>Key Results</h2></div>
  <div class="pp-stats">
    <div class="pp-stat"><strong>23%</strong><span>lower closed-loop linear-velocity error: feedback estimator at 500&nbsp;Hz vs. memoryless</span></div>
    <div class="pp-stat"><strong>19%</strong><span>lower error on replayed simulation data from training the feedback input with noise</span></div>
    <div class="pp-stat"><strong>17%</strong><span>lower closed-loop error from noise training vs. the same estimator without it</span></div>
    <div class="pp-stat"><strong>~3&times;</strong><span>lower angular-velocity error on real-robot logs at 500&nbsp;Hz vs. 50&nbsp;Hz</span></div>
  </div>
  <p class="pp-takeaway">Run feedback estimators faster than the policy, and perturb their previous estimate during training; the noise-trained feedback estimator was the most accurate on real-robot data without fine-tuning.</p>
</section>

<section class="pp-section pp-accent--est pp-soon">
  <p>More details will be provided soon (paper under review).</p>
</section>

<p class="pp-back"><a href="projects.html#estimation">&larr; Back to Projects map</a></p>
