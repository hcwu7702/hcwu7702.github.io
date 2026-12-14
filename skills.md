---
layout: default
title: "Skills"
wide: true
---

<header class="pp-hero pp-accent--loc rl-hero">
  <h1>Robot Learning with Isaac Lab: From Scene to Real Robot</h1>
  <div class="rl-split">
    <div class="slideshow rl-slides" data-delay="5000" aria-roledescription="carousel" aria-label="Examples">
      <div class="slideshow__frame">
        <figure class="slide is-active">
          <img class="zoomable" src="assets/img/projects/isaacsim/park-rain.jpg" alt="ANYmal in a park scene in heavy rain in Isaac Sim">
          <figcaption>Custom Isaac-Sim scene: ANYmal in heavy rain</figcaption>
        </figure>
        <figure class="slide">
          <img class="zoomable" src="assets/img/projects/isaacsim/forest-snow.jpg" alt="ANYmal on a snowy forest trail in Isaac Sim, with LiDAR and camera views">
          <figcaption>Custom Isaac-Sim forest scene in snow</figcaption>
        </figure>
        <figure class="slide">
          <img class="zoomable" src="assets/img/research/Quadrupedal_Robot_in_IsaacLab.jpg" alt="Many quadruped robots training in parallel in Isaac Lab">
          <figcaption>Massively parallel training in Isaac Lab</figcaption>
        </figure>
        <figure class="slide">
          <img class="zoomable" src="assets/img/keyvisual/estimation_overview_v2.jpg" alt="Overview of the controlled study of learned state estimators">
          <figcaption>Controlled evaluation of learned state estimators</figcaption>
        </figure>
        <figure class="slide">
          <img class="zoomable" src="assets/img/keyvisual/navigation_scenarios.jpg" alt="StratMamba scenes: Isaac Lab block maze, Gazebo course, Isaac Lab dynamic obstacles, and the real-world Go1 test">
          <figcaption>StratMamba: from Isaac Lab scenes to a real Go1</figcaption>
        </figure>
        <figure class="slide">
          <img class="zoomable" src="assets/img/research/StratMamba_Go1_static_obstacles.jpg" alt="StratMamba running on a real Unitree Go1 around static obstacles">
          <figcaption>Sim-to-real: StratMamba on a real Unitree Go1</figcaption>
        </figure>
      </div>
      <button class="slideshow__btn slideshow__btn--prev" type="button" aria-label="Previous example">&lsaquo;</button>
      <button class="slideshow__btn slideshow__btn--next" type="button" aria-label="Next example">&rsaquo;</button>
      <div class="slideshow__dots" role="tablist"></div>
    </div>
    <ol class="rl-flow">
      <li class="rl-step--env"><a href="isaacsim-tools.html#data-collection"><strong>Scene construction</strong><span>Custom Isaac Lab / Isaac-Sim worlds: mazes, terrain, parks, forests, rain and snow</span></a></li>
      <li class="rl-step--obs"><a href="error-feedback.html"><strong>Observations &amp; rewards</strong><span>Error-aware inputs, learned state estimates, AMP motion priors</span></a></li>
      <li class="rl-step--loc"><a href="torque-amp.html"><strong>Training</strong><span>Massively parallel PPO / AMP, torque-level policies at 1&nbsp;kHz</span></a></li>
      <li class="rl-step--est"><a href="learned-state-estimation.html"><strong>Evaluation</strong><span>Matched A/B and closed-loop tests across robots</span></a></li>
      <li class="rl-step--nav"><a href="stratmamba.html"><strong>Sim-to-real</strong><span>ONNX export, deployed on a real Unitree Go1 with LiDAR</span></a></li>
    </ol>
  </div>
</header>

<div class="rl-more">
  <a class="rl-card pp-accent--nav" href="stratmamba.html">
    <h3>Navigation &amp; sequence models</h3>
    <div class="pp-pills"><span class="tag-chip">Mamba</span><span class="tag-chip">LSTM</span><span class="tag-chip">JEPA world models</span></div>
  </a>
  <a class="rl-card pp-accent--est" href="learned-state-estimation.html">
    <h3>State estimation</h3>
    <div class="pp-pills"><span class="tag-chip">Learned estimators</span><span class="tag-chip">Multirate</span><span class="tag-chip">Predictor–corrector</span></div>
  </a>
  <a class="rl-card pp-accent--env" href="isaacsim-tools.html">
    <h3>Simulation tooling</h3>
    <div class="pp-pills"><span class="tag-chip">Headless Isaac-Sim streaming</span><span class="tag-chip">ROS 2 data collection</span><span class="tag-chip">LiDAR · IMU</span></div>
  </a>
</div>

<section class="rl-toolbox">
  <h2>Toolbox</h2>
  <dl>
    <div class="pp-accent--loc"><dt>Robotics &amp; Control</dt><dd class="pp-pills"><span class="tag-chip">Torque-based RL (PPO, AMP)</span><span class="tag-chip">Legged locomotion</span><span class="tag-chip">Sim-to-real</span><span class="tag-chip">Learned state estimation</span></dd></div>
    <div class="pp-accent--obs"><dt>Learning &amp; Simulation</dt><dd class="pp-pills"><span class="tag-chip">Isaac Lab</span><span class="tag-chip">Isaac-Sim</span><span class="tag-chip">PyTorch</span><span class="tag-chip">Mamba</span><span class="tag-chip">LSTM</span><span class="tag-chip">JEPA world models</span><span class="tag-chip">RSL-RL</span><span class="tag-chip">SKRL</span><span class="tag-chip">MuJoCo</span></dd></div>
    <div class="pp-accent--env"><dt>Software &amp; Tools</dt><dd class="pp-pills"><span class="tag-chip">Python</span><span class="tag-chip">C++</span><span class="tag-chip">ROS 2</span><span class="tag-chip">Gazebo</span><span class="tag-chip">ONNX</span><span class="tag-chip">MATLAB</span><span class="tag-chip">Docker</span><span class="tag-chip">Git/GitHub</span><span class="tag-chip">Linux</span></dd></div>
    <div class="pp-accent--nav"><dt>Hardware</dt><dd class="pp-pills"><span class="tag-chip">Unitree Go1/Go2</span><span class="tag-chip">NVIDIA Jetson</span><span class="tag-chip">RGB-D cameras</span><span class="tag-chip">LiDAR</span><span class="tag-chip">Vicon motion capture</span></dd></div>
  </dl>
</section>
