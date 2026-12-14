---
layout: default
title: "Home"
wide: true
---

<div class="home-top">
  <div class="home-main">

<section class="intro">
  <img class="intro__photo" src="assets/img/profile.jpg" alt="Hung-Chieh Wu"
       onerror="this.onerror=null;this.src='data:image/svg+xml;utf8,&lt;svg xmlns=%22http://www.w3.org/2000/svg%22 width=%22170%22 height=%22170%22&gt;&lt;rect width=%22100%25%22 height=%22100%25%22 fill=%22%23eef0f3%22/&gt;&lt;text x=%2250%25%22 y=%2250%25%22 font-family=%22Georgia,serif%22 font-size=%2256%22 fill=%22%239aa1ab%22 text-anchor=%22middle%22 dominant-baseline=%22central%22&gt;HCW&lt;/text&gt;&lt;/svg&gt;'">
  <div class="intro__body">
    <h1>Hung-Chieh Wu</h1>
    <p class="intro__role">Ph.D. Candidate in Electrical Engineering &middot; Penn State</p>
    <p class="intro__lead">I work on <strong>learning-based control and estimation for robotics</strong> — quadruped locomotion, navigation, state estimation, and now exploring world-model navigation. I currently work with Professor Donald Ebeigbe in the <a href="https://sites.psu.edu/carl/">Control &amp; Autonomous Robotics Lab</a> at Penn State. My goal is to make legged robots move and navigate robustly in the real world by combining state-of-the-art learning-based methods such as reinforcement learning and world models.</p>
    <div class="links">
      <a class="l-mail" href="mailto:hungchieh@psu.edu"><svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M3 6h18v12H3z M3 6l9 7 9-7"/></svg>Email</a>
      <a class="l-cv" href="assets/docs/Hung_Chieh_CV.pdf"><svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 3h8l4 4v14H6z M14 3v4h4 M9 12h6 M9 16h6"/></svg>CV</a>
      <a class="l-gh" href="https://github.com/hcwu7702"><svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M8 8l-4 4 4 4 M16 8l4 4-4 4 M13.5 6l-3 12"/></svg>GitHub</a>
      <a class="l-li" href="https://www.linkedin.com/in/hung-chieh-wu"><svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 8h16v12H4z M9 8V5h6v3 M4 13h16"/></svg>LinkedIn</a>
      <a class="l-gs" href="https://scholar.google.com/citations?user=9_KSt2oAAAAJ&hl=en"><svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M2 9l10-5 10 5-10 5z M6 11v5c3 2.5 9 2.5 12 0v-5"/></svg>Google Scholar</a>
      <a class="l-orcid" href="https://orcid.org/0009-0009-2140-4817"><svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M3 5h18v14H3z M8 9v6 M12 9h2.5a3 3 0 010 6H12z"/></svg>ORCID</a>
    </div>
  </div>
</section>

<h2 class="overview-head">Research Overview</h2>
<p class="map-lead">My research spans several directions: navigation, policy observations, locomotion, state estimation, and simulation tools. Each one improves a different part of the same learning-based control loop for legged robots.</p>
{% include research-map.html hint=true %}

  </div>

  <aside class="home-side">
    <div class="slideshow" aria-roledescription="carousel" aria-label="Photos">
      <div class="slideshow__frame">
      <figure class="slide is-active">
        <img src="assets/img/projects/isaacsim/park-rain.jpg" alt="ANYmal walking a park path in heavy rain in Isaac Sim">
        <figcaption>Isaac-Sim data collection: ANYmal in heavy rain</figcaption>
      </figure>
      <figure class="slide">
        <img src="assets/img/projects/isaacsim/forest-snow.jpg" alt="ANYmal on a forest trail in snow in Isaac Sim">
        <figcaption>Isaac-Sim data collection: forest in snow</figcaption>
      </figure>
      <figure class="slide">
        <img src="assets/img/research/Robot_dog.jpg" alt="Quadruped robot dog">
        <figcaption>Unitree quadruped robot</figcaption>
      </figure>
      <figure class="slide">
        <img src="assets/img/research/StratMamba_Go1_static_obstacles.jpg" alt="Unitree Go1 with LiDAR navigating around static obstacles to a goal in a real-world StratMamba test">
        <figcaption>StratMamba: LiDAR navigation on a real Unitree Go1</figcaption>
      </figure>
      <figure class="slide">
        <img src="assets/img/research/HungChieh_comprehensive.jpg" alt="Hung-Chieh Wu — comprehensive exam">
        <figcaption>Pass Comprehensive Exam</figcaption>
      </figure>
      <figure class="slide">
        <img src="assets/img/research/CARL_group_photo.jpg" alt="Control and Autonomous Robotics Lab group photo">
        <figcaption>Control &amp; Autonomous Robotics Lab</figcaption>
      </figure>
      <figure class="slide">
        <img src="assets/img/research/Robomaster_RoboX_Team.jpg" alt="RoboMaster RoboX team">
        <figcaption>RoboMaster RoboX team (PSU Mechnittany)</figcaption>
      </figure>
      </div>
      <button class="slideshow__btn slideshow__btn--prev" type="button" aria-label="Previous photo">&lsaquo;</button>
      <button class="slideshow__btn slideshow__btn--next" type="button" aria-label="Next photo">&rsaquo;</button>
      <div class="slideshow__dots" role="tablist"></div>
    </div>

    <div class="side-news">
      <h2>News</h2>
      <ul class="news">
    <li><span class="news__date">2026 · Fall</span> <span>Extended my <a href="https://alpha-z.ai/">AlphaZ Robotics</a> internship to keep contributing to robot navigation research.</span></li>
    <li><span class="news__date">2026 · Jun 16</span> <span><a href="stratmamba.html">StratMamba</a> paper accepted at <a href="https://2026.ieee-iros.org/">IEEE/RSJ IROS 2026</a>, now <a href="https://ieeexplore.ieee.org/abstract/document/11776446/">on IEEE Xplore</a>.</span></li>
    <li><span class="news__date">2026 · Summer</span> <span>Joining <a href="https://alpha-z.ai/">AlphaZ Robotics</a> for a summer internship again!</span></li>
    <li><span class="news__date">2025 · Aug 8</span> <span>Passed the Comprehensive Exam and became a Penn State Ph.D. Candidate.</span></li>
  </ul>
    </div>

    <div class="side-cv">
      <div>
        <p class="side-cv__title">Curriculum Vitae</p>
        <p class="side-cv__meta">PDF &middot; updated Dec 2026</p>
      </div>
      <a class="btn" href="assets/docs/Hung_Chieh_CV.pdf">Download CV</a>
    </div>
  </aside>
</div>

<h2>Education</h2>
<div class="card" markdown="1">
- **Ph.D. Candidate, Electrical Engineering** — The Pennsylvania State University (Fall 2022 – Present, expected August 2027). Advisor: Prof. Donald Ebeigbe.
  Dissertation: *Stateful and Error-Aware Policy Inputs for Torque-Based Reinforcement Learning Locomotion*.
- **B.S. in Bio-Industrial Mechatronics Engineering** — National Chung Hsing University, Taiwan (Fall 2017 – Spring 2021). Advisor: [Prof. Yao-Chuan Tsai](https://pmmlnchu.wordpress.com/advisor/). Junior/senior GPA 4.13/4.3, rank 1/53.
</div>

<h2>Selected Experience</h2>
<div class="card" markdown="1">
- **Research Intern, [AlphaZ Robotics](https://alpha-z.ai/)** (Summer 2025; Summer 2026 – Present) — Designed [StratMamba](stratmamba.html), a Mamba-based LiDAR navigation policy (first-author, IROS 2026), and deployed it on a real Unitree Go1 (73/80 successful runs vs. 26/80 for LSTM). Now training hazard-aware RL policies in Isaac Lab for autonomous patrolling of industrial sites.
- **Research Assistant, [Control & Autonomous Robotics Lab](https://sites.psu.edu/carl/), PSU** (Fall 2025 – Present) — 1 kHz torque-based AMP locomotion in Isaac Lab and energy use across gaits; policy input design for learned tracking control; learned state estimators evaluated on real Go1 data.
- **Team Captain, Embedded Systems Team ([RoboMaster RoboX](https://sites.psu.edu/robox/about-us-2/)), PSU Mechnittany** (Fall 2024 – Summer 2025) — Led the embedded team to a Top-5 finish at the 2025 international competition.
- **Teaching Assistant, Linear Control Systems, PSU** (Fall 2023 – Spring 2025) — Led MATLAB/Simulink labs on state-space modeling, feedback control, and stability analysis.
- **[Undergraduate Research](undergrad.html), NCHU, Taiwan** (Spring 2019 – Summer 2022) — an RGB-thermal greenhouse monitoring system; helped <a href="https://www.ichase.io/" target="_blank" rel="noopener">iChase Technology</a> build a YOLO bird-tracking prototype with laser deterrence; led a 4-member team to 2nd (2019) and 3rd (2020) in the Agricultural Robotics Competition.
</div>

<p><a href="about.html">See full experience &rarr;</a></p>

<h2>Selected Publications</h2>
<div class="card" markdown="1">
- **H.-C. Wu**, X. Zhang, K. Sinaei, R. Abnavi, K. Weerakoon, C. Bradley, S. Fakoorian, J. Li, and D. Ebeigbe, *"StratMamba: Strategic and Reactive Stream Partitioning for Path-Efficient LiDAR-Based Obstacle Avoidance,"* IEEE/RSJ IROS, 2026. [Paper (IEEE Xplore)](https://ieeexplore.ieee.org/abstract/document/11776446/){:.pub-link .pub-link--paper} [Project page](stratmamba.html){:.pub-link .pub-link--web}
- K. Sinaei, **H.-C. Wu**, and D. Ebeigbe, *"Safety-Critical Position Control of Robots: A Model-Free Approach,"* American Control Conference (ACC), 2025. [Project website](https://safe-position-control-robot.netlify.app/){:.pub-link .pub-link--web}
- <span class="status status--review">Under review</span> **H.-C. Wu**, M. Saberi, K. Sinaei, and D. Ebeigbe, *"A Controlled Study of Learned State Estimators under Various Rate, Feedback, and Noise Conditions for Legged Locomotion,"* Learning for Dynamics and Control (L4DC), 2027. [Project page](learned-state-estimation.html){:.pub-link .pub-link--web}
</div>

<p><a href="publications.html">All publications &rarr;</a></p>

<h2>Awards &amp; Honors</h2>
<div class="card" markdown="1">
- Melvin P. Bloom Memorial Graduate Fellowship in Electrical Engineering, Penn State (2024)
- NCHU Golden Key Award — top-performing student in the class (2021)
- Third Place, Undergraduate Research Poster Competition, BIME Department (2021)
</div>
