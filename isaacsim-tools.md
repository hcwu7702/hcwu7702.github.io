---
layout: default
title: "Isaac-Sim Tools and Studies"
wide: true
---

<header class="pp-hero pp-accent--env">
  <h1>Isaac-Sim Tools and Studies</h1>
  <p class="pp-tagline">Simulation infrastructure I built for legged-robot research: a shared GPU streaming setup, a sensor-data recorder, and an energy study.</p>
  <div class="pp-pills">
    <span class="tag-chip tag-chip--tool">Tutorial tool for Course</span>
    <span class="tag-chip tag-chip--tool">Simulation tool for Lab</span>
    <span class="tag-chip tag-chip--tool">Research project</span>
    <span class="tag-chip tag-chip--video">▶ Video</span>
  </div>
  <dl class="pp-facts">
    <div><dt>Simulator</dt><dd>NVIDIA Isaac Sim</dd></div>
    <div><dt>Robots</dt><dd>Spot · ANYmal-C · Go2 · Go1</dd></div>
    <div><dt>Sensors</dt><dd>LiDAR · IMU · ground truth</dd></div>
    <div><dt>Stack</dt><dd>Browser streaming · Docker · ROS 2</dd></div>
  </dl>
</header>

<nav class="pp-nav" aria-label="Sections">
  <a href="#stream-manager">Stream Manager</a>
  <a href="#data-collection">Data Collection</a>
  <a href="#gait-energy">Gait Energy Study</a>
</nav>

<section class="pp-section pp-accent--env" id="stream-manager">
  <div class="pp-head">
    <h2>Isaac-Sim Stream Manager</h2>
    <div class="pp-pills"><span class="tag-chip tag-chip--tool">Tutorial tool for Course</span></div>
  </div>
  <p class="pp-tagline">Runs Isaac Sim on a shared lab GPU workstation and streams it to laptop browsers, so a class can use it for demos without installing anything.</p>

  <figure class="research-map pp-diagram">
    <svg viewBox="0 0 900 300" role="img" aria-labelledby="sm-title sm-desc" xmlns="http://www.w3.org/2000/svg">
      <title id="sm-title">Stream manager architecture</title>
      <desc id="sm-desc">A laptop browser connects to the workstation. On the workstation, a manager panel starts and stops instances. Each instance runs on its own GPU and has a web desktop, a web viewer and headless Isaac Sim. An instance can run an add-on such as data collection.</desc>
      <defs><marker id="sm-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="#333"/></marker></defs>
      <g font-family="system-ui, sans-serif" text-anchor="middle">
        <rect x="14" y="98" width="150" height="104" rx="12" fill="#dbe8f7" stroke="#2f6fb5" stroke-width="1.6"/>
        <text x="89" y="138" font-size="16" font-weight="700" fill="#1b2a3a">Laptop</text>
        <text x="89" y="160" font-size="12.5" fill="#333">browser tab</text>
        <text x="89" y="178" font-size="12.5" fill="#333">admin or student</text>
        <line x1="166" y1="150" x2="262" y2="150" stroke="#333" stroke-width="2" stroke-dasharray="6 4" marker-end="url(#sm-arrow)"/>
        <text x="214" y="138" font-size="12.5" font-weight="600" fill="#333">web stream</text>
        <rect x="266" y="12" width="620" height="276" rx="14" fill="#f6f6f6" stroke="#555" stroke-width="1.6"/>
        <text x="576" y="36" font-size="15" font-weight="700" fill="#333">Lab GPU workstation</text>
        <rect x="284" y="52" width="148" height="220" rx="10" fill="#ececec" stroke="#555" stroke-width="1.3"/>
        <text x="358" y="86" font-size="14" font-weight="700" fill="#222">Manager panel</text>
        <text x="358" y="114" font-size="12" fill="#333">start · stop · restart</text>
        <text x="358" y="134" font-size="12" fill="#333">GPU use · logs</text>
        <rect x="300" y="160" width="116" height="40" rx="8" fill="#fff" stroke="#999"/>
        <text x="358" y="185" font-size="12" fill="#333">Admin panel</text>
        <rect x="300" y="212" width="116" height="40" rx="8" fill="#fff" stroke="#999"/>
        <text x="358" y="237" font-size="12" fill="#333">Student panel</text>
        <line x1="434" y1="150" x2="456" y2="150" stroke="#333" stroke-width="1.6" marker-end="url(#sm-arrow)"/>
        <g>
          <rect x="460" y="52" width="410" height="100" rx="10" fill="#fff" stroke="#555" stroke-width="1.3"/>
          <text x="480" y="74" font-size="12.5" font-weight="700" fill="#222" text-anchor="start">Instance 1 · GPU 0</text>
          <rect x="476" y="86" width="112" height="50" rx="8" fill="#ececec" stroke="#999"/><text x="532" y="116" font-size="12" fill="#333">Web desktop</text>
          <rect x="606" y="86" width="112" height="50" rx="8" fill="#ececec" stroke="#999"/><text x="662" y="116" font-size="12" fill="#333">Web viewer</text>
          <rect x="736" y="86" width="118" height="50" rx="8" fill="#d6d6d6" stroke="#555"/><text x="795" y="109" font-size="12" font-weight="600" fill="#222">Isaac Sim</text><text x="795" y="125" font-size="10.5" fill="#444">headless</text>
          <line x1="588" y1="111" x2="604" y2="111" stroke="#333" stroke-width="1.4" marker-end="url(#sm-arrow)"/>
          <line x1="718" y1="111" x2="734" y2="111" stroke="#333" stroke-width="1.4" marker-end="url(#sm-arrow)"/>
        </g>
        <g>
          <rect x="460" y="170" width="410" height="100" rx="10" fill="#fff" stroke="#555" stroke-width="1.3" stroke-dasharray="5 3"/>
          <text x="480" y="192" font-size="12.5" font-weight="700" fill="#222" text-anchor="start">Instance 2 · GPU 2 · add-on</text>
          <rect x="476" y="204" width="112" height="50" rx="8" fill="#ececec" stroke="#999"/><text x="532" y="234" font-size="12" fill="#333">Web desktop</text>
          <rect x="606" y="204" width="112" height="50" rx="8" fill="#ececec" stroke="#999"/><text x="662" y="234" font-size="12" fill="#333">Web viewer</text>
          <rect x="736" y="204" width="118" height="50" rx="8" fill="#dcefdc" stroke="#2f7d3a"/><text x="795" y="227" font-size="12" font-weight="600" fill="#222">Data collection</text><text x="795" y="243" font-size="10.5" fill="#444">add-on</text>
          <line x1="588" y1="229" x2="604" y2="229" stroke="#333" stroke-width="1.4" marker-end="url(#sm-arrow)"/>
          <line x1="718" y1="229" x2="734" y2="229" stroke="#333" stroke-width="1.4" marker-end="url(#sm-arrow)"/>
        </g>
      </g>
    </svg>
  </figure>

  <div class="shot-grid">
    <figure><img class="zoomable" src="assets/img/projects/isaacsim/isaac-sim-in-browser.jpg" alt="Isaac Sim running on the workstation, viewed in a laptop browser"><figcaption>Isaac Sim in a laptop browser</figcaption></figure>
    <figure><img class="zoomable" src="assets/img/projects/isaacsim/student-panel.jpg" alt="Student panel with GPU use and an Open button per instance"><figcaption>Student panel: status and Open</figcaption></figure>
    <figure><img class="zoomable" src="assets/img/projects/isaacsim/mode-chooser.jpg" alt="Choice page: control the simulation or view only"><figcaption>Control or view only</figcaption></figure>
    <figure><img class="zoomable" src="assets/img/projects/isaacsim/manager-gpus.jpg" alt="Admin panel GPU strip, one instance per GPU"><figcaption>Admin panel: GPU use</figcaption></figure>
  </div>

  <div class="pp-trio">
    <div><h3>The problem</h3><ul>
      <li>Isaac Sim runs on a lab GPU workstation; students work from laptops</li>
      <li>Installing Isaac Sim on every student laptop is not practical</li>
      <li>A class needs shared, hands-on access for demos</li>
    </ul></div>
    <div><h3>How it works</h3><ul>
      <li>Each instance is a Docker Compose stack: web desktop, web viewer, headless Isaac Sim</li>
      <li>Each instance is pinned to its own GPU, with its own address and login</li>
      <li>Isaac Sim stays on the workstation; the laptop only needs a browser tab</li>
    </ul></div>
    <div><h3>Features</h3><ul>
      <li>Admin panel: start, stop, restart, pick GPUs, logs, GPU use</li>
      <li>Student panel: status and an Open button; control (one person) or view only (anyone)</li>
      <li>Add-on instances such as data collection, opened to students with Allow students</li>
    </ul></div>
  </div>
  <p class="pp-used">Used by: lab students, for tutorials and shared simulation work</p>
</section>

<section class="pp-section pp-accent--env" id="data-collection">
  <div class="pp-head">
    <h2>Isaac-Sim Data Collection</h2>
    <div class="pp-pills"><span class="tag-chip tag-chip--tool">Simulation tool for Lab</span></div>
  </div>
  <p class="pp-tagline">Drive a legged robot through simulated scenes and record LiDAR, IMU and ground truth.</p>

  <div class="clip-grid">
  <figure><video autoplay loop muted playsinline preload="auto" poster="assets/img/projects/isaacsim/park-rain.jpg"><source src="assets/img/projects/isaacsim/park-rain.webm" type="video/webm"><source src="assets/img/projects/isaacsim/park-rain.mp4" type="video/mp4"></video><figcaption>Park, heavy rain</figcaption></figure>
  <figure><video autoplay loop muted playsinline preload="auto" poster="assets/img/projects/isaacsim/forest-snow.jpg"><source src="assets/img/projects/isaacsim/forest-snow.webm" type="video/webm"><source src="assets/img/projects/isaacsim/forest-snow.mp4" type="video/mp4"></video><figcaption>Forest, heavy snow</figcaption></figure>
  <figure><video autoplay loop muted playsinline preload="auto" poster="assets/img/projects/isaacsim/office-walk.jpg"><source src="assets/img/projects/isaacsim/office-walk.webm" type="video/webm"><source src="assets/img/projects/isaacsim/office-walk.mp4" type="video/mp4"></video><figcaption>Office</figcaption></figure>
</div>

  <div class="pp-trio">
    <div><h3>What it does</h3><ul>
      <li>Records LiDAR, IMU and ground truth as ROS 2 bags</li>
      <li>Data for LiDAR and LiDAR-inertial odometry research</li>
      <li>Rain and snow are real geometry the LiDAR hits</li>
    </ul></div>
    <div><h3>How it works</h3><ul>
      <li>Robots: ANYmal-C, Spot, Go2</li>
      <li>Scenes: park, forest, yard, warehouse, office</li>
      <li>Drive by keyboard, or an autopilot follows a clicked route</li>
    </ul></div>
    <div><h3>What I built</h3><ul>
      <li>Scenes, weather, autopilot and recorder</li>
      <li>A browser panel to set up and run sessions</li>
    </ul></div>
  </div>
  <p class="pp-used">Related: <a href="projects.html#estimation">Learned State Estimation</a></p>
</section>

<section class="pp-section pp-accent--loc" id="gait-energy">
  <div class="pp-head">
    <h2>Gait Energy Study</h2>
    <div class="pp-pills"><span class="tag-chip tag-chip--tool">Research project</span><span class="tag-chip tag-chip--video">▶ Video</span></div>
  </div>
  <p class="pp-tagline">How a quadruped's energy use changes across gaits and slopes.</p>

  <div class="video-wrap">
    <iframe src="https://www.youtube-nocookie.com/embed/DkkW8xbTq-g?rel=0"
            title="Learned quadruped gaits on slopes with joint power and footfall patterns"
            loading="lazy"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowfullscreen></iframe>
  </div>
  <figure class="page-figure">
    <img class="zoomable" src="assets/img/projects/gait-energy/system.jpg" alt="Torque control pipeline: velocity command, trained policy, low-level controller, ROS 2 torque loop, motor limit, Go1 in Isaac Sim">
    <figcaption>Low-level torque control pipeline</figcaption>
  </figure>

  <div class="pp-trio">
    <div><h3>What it does</h3><ul>
      <li>Compares learned gaits on slopes by joint power</li>
      <li>Shows footfall patterns next to energy use</li>
    </ul></div>
    <div><h3>How it works</h3><ul>
      <li>A trained policy sends joint torques to a Go1 in Isaac Sim</li>
      <li>Torques go direct or through a ROS 2 torque-processing loop</li>
      <li>A motor model applies each joint's torque–speed limit</li>
    </ul></div>
    <div><h3>What I studied</h3><ul>
      <li>Energy use of learned gaits across slopes</li>
      <li>How gait and footfall pattern relate to joint power</li>
    </ul></div>
  </div>
  <p class="pp-used">Related: <a href="projects.html#locomotion">Torque-Based AMP Locomotion</a></p>
</section>

<p class="pp-back"><a href="projects.html#environment">&larr; Back to Projects map</a></p>
