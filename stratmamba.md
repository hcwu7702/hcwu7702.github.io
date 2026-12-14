---
layout: default
title: "StratMamba"
---

<div class="project-hero">
  <h1>StratMamba: Strategic and Reactive Stream Partitioning<br>for Path-Efficient LiDAR-Based Obstacle Avoidance</h1>
  <p class="authors">
    <strong>Hung-Chieh Wu</strong><sup>1,2</sup>, Xiaopan Zhang<sup>2,3</sup>, Kasra Sinaei<sup>1,2</sup>, Ryan Abnavi<sup>2</sup>,
    Kasun Weerakoon<sup>2</sup>, Christopher Bradley<sup>2,4</sup>, Seyed Fakoorian<sup>2</sup>, Jiachen Li<sup>3</sup>, Donald Ebeigbe<sup>1</sup>
  </p>
  <p class="affil"><sup>1</sup>The Pennsylvania State University &nbsp;&middot;&nbsp; <sup>2</sup><a href="https://alpha-z.ai/">AlphaZ Robotics</a> &nbsp;&middot;&nbsp; <sup>3</sup>Georgia Institute of Technology &nbsp;&middot;&nbsp; <sup>4</sup>Massachusetts Institute of Technology (CSAIL)</p>

  <p class="venue">IEEE/RSJ International Conference on Intelligent Robots and Systems (IROS), 2026</p>

  <div class="links">
    <a href="https://ieeexplore.ieee.org/abstract/document/11776446/">Paper (IEEE Xplore)</a>
  </div>
</div>

<div class="video-wrap">
  <iframe src="https://www.youtube-nocookie.com/embed/Z0FfO_AVaSw?rel=0"
          title="StratMamba demo"
          loading="lazy"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowfullscreen></iframe>
</div>

## Where StratMamba Sits

StratMamba is the navigation layer. It reasons about the goal and nearby obstacles and sends velocity commands down to the locomotion policy. Click a block to open the related project.

<figure class="research-map">
  <svg viewBox="0 0 760 232" role="img" aria-labelledby="nav-title nav-desc" xmlns="http://www.w3.org/2000/svg">
    <title id="nav-title">Navigation to locomotion</title>
    <desc id="nav-desc">A goal and a LiDAR scan feed the StratMamba navigation policy, with a strategic stream and a reactive stream. It sends a velocity command to the locomotion policy, which drives the robot. LiDAR scans and proprioception flow back.</desc>
    <defs>
      <marker id="arrow-nav" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
        <path d="M0,0 L10,5 L0,10 z" fill="#333"/>
      </marker>
    </defs>

    <g class="map-arrows" fill="none" stroke="#333" stroke-width="1.6">
      <line x1="126" y1="50" x2="163" y2="50" marker-end="url(#arrow-nav)"/>
      <line x1="126" y1="140" x2="163" y2="140" marker-end="url(#arrow-nav)"/>
      <line x1="390" y1="95" x2="448" y2="95" marker-end="url(#arrow-nav)"/>
      <line x1="590" y1="95" x2="628" y2="95" marker-end="url(#arrow-nav)"/>
      <polyline points="691,135 691,185 520,185 520,138" marker-end="url(#arrow-nav)"/>
      <polyline points="691,185 691,218 67,218 67,173" marker-end="url(#arrow-nav)"/>
    </g>
    <g class="map-labels" font-size="12" fill="#555">
      <text x="419" y="80" text-anchor="middle">velocity</text>
      <text x="419" y="113" text-anchor="middle">command</text>
      <text x="609" y="84" text-anchor="middle">action</text>
      <text x="606" y="178" text-anchor="middle">proprioception</text>
      <text x="380" y="211" text-anchor="middle">LiDAR scan</text>
    </g>

    <a class="map-node" href="stratmamba.html">
      <rect x="8" y="20" width="118" height="60" rx="9" fill="#ececec" stroke="#555"/>
      <text x="67" y="46" text-anchor="middle" class="map-title">Goal</text>
      <text x="67" y="65" text-anchor="middle" class="map-sub">target position</text>
    </a>

    <a class="map-node" href="stratmamba.html">
      <rect x="8" y="110" width="118" height="60" rx="9" fill="#dbe7f6" stroke="#555"/>
      <text x="67" y="136" text-anchor="middle" class="map-title">LiDAR</text>
      <text x="67" y="155" text-anchor="middle" class="map-sub">obstacles</text>
    </a>

    <a class="map-node" href="stratmamba.html">
      <rect x="165" y="12" width="225" height="160" rx="9" fill="#d8eef1" stroke="#1f7a85" stroke-width="1.5"/>
      <text x="277" y="40" text-anchor="middle" class="map-title">Navigation Policy</text>
      <text x="277" y="59" text-anchor="middle" class="map-sub">StratMamba · IROS 2026</text>
      <rect class="map-inner" x="182" y="76" width="191" height="34" rx="7" fill="#b5dce2" stroke="#1f7a85" stroke-opacity="0.55"/>
      <text x="277" y="98" text-anchor="middle" class="map-inner-text">Strategic Stream (goal)</text>
      <rect class="map-inner" x="182" y="122" width="191" height="34" rx="7" fill="#b5dce2" stroke="#1f7a85" stroke-opacity="0.55"/>
      <text x="277" y="144" text-anchor="middle" class="map-inner-text">Reactive Stream (obstacles)</text>
    </a>

    <a class="map-node" href="projects.html#locomotion">
      <rect x="450" y="55" width="140" height="80" rx="9" fill="#dcefdc" stroke="#2f7d3a" stroke-width="1.5"/>
      <text x="520" y="92" text-anchor="middle" class="map-title">Locomotion</text>
      <text x="520" y="112" text-anchor="middle" class="map-title">Policy</text>
    </a>

    <a class="map-node" href="projects.html#environment">
      <rect x="630" y="55" width="122" height="80" rx="9" fill="#ececec" stroke="#555" stroke-width="1.5"/>
      <text x="691" y="85" text-anchor="middle" class="map-title">Robot and</text>
      <text x="691" y="104" text-anchor="middle" class="map-title">Environment</text>
      <text x="691" y="124" text-anchor="middle" class="map-sub">Unitree Go1</text>
    </a>
  </svg>
</figure>

## Abstract

This paper proposes **StratMamba**, a dual-stream Mamba-based temporal modeling architecture that more efficiently captures the long-horizon temporal dependencies required for robot navigation in complex and obstacle-rich environments. StratMamba combines fast-decay and slow-decay memory streams: the **fast-decay (proximity) stream** processes high-frequency LiDAR data for *reactive* obstacle avoidance, while the **slow-decay (goal) stream** maintains longer-horizon goal information for *strategic* planning. We evaluate diverse obstacle-avoidance scenarios in IsaacLab and Gazebo, and validate successful sim-to-real deployment on a Unitree GO1 quadruped navigating around static and dynamic obstacles. Against temporal RL baselines (LSTM, Transformer, and Vanilla-Mamba), StratMamba achieves exceptional temporal-reasoning efficiency with a lower timeout rate while maintaining the fastest navigation speed (576 median steps, 5.0% better than Vanilla-Mamba) and the highest path optimality (0.915 path efficiency). In the real world, StratMamba remains robust across extended LiDAR ranges, demonstrating that dual-stream partitioning effectively balances reactive safety with strategic navigation under challenging sensing conditions.

<figure>
  <img src="assets/projects/stratmamba/Overview.jpg" alt="Overview of the StratMamba architecture">
  <figcaption>Overview of StratMamba: observation sequences are partitioned into a proximity stream for reactive obstacle avoidance and a goal stream for strategic navigation, fused and fed to a PPO actor-critic.</figcaption>
</figure>

## Key Contributions

- **Dual-rate state partitioning.** A Mamba-based RL policy that separates *reactive* obstacle avoidance from *strategic*, goal-directed planning via complementary streams with disjoint input routing.
- **Faster, more stable training.** Converges up to **1.5× faster** than LSTM and Transformer across all sequence lengths, while retaining Mamba's linear *O(L)* complexity.
- **State-of-the-art navigation.** Lowest timeout rate (**0.4%** vs. 34.0% for LSTM), up to 13.4% higher path efficiency, and the smoothest trajectories (best SPARC and LDLJ).
- **Robust sim-to-real transfer.** Generalizes from IsaacLab (Unitree GO2) to Gazebo (Clearpath Husky) to a real Unitree GO1 — and stays reliable at extended LiDAR ranges where Vanilla-Mamba and Transformer fail catastrophically.

## Results at a Glance

| Method | Timeout ↓ | Median steps ↓ | Path efficiency ↑ | SPARC ↑ |
|---|---|---|---|---|
| LSTM | 34.0% | 684 | 0.807 | −3.624 |
| Transformer | 1.1% | 621 | 0.851 | −3.594 |
| Vanilla-Mamba | 0.8% | 606 | 0.865 | −3.578 |
| **StratMamba (ours)** | **0.4%** | **576** | **0.915** | **−3.550** |

*Averaged over sequence lengths L ∈ {3, 5, 8, 12} in IsaacLab. In real-world GO1 trials, StratMamba reaches the best success rate and SPL across both 1.5 m and 3.0 m LiDAR ranges.*

<figure>
  <img src="assets/projects/stratmamba/reward_all_lengths.jpg" alt="Normalized training reward of LSTM, Transformer, Mamba, and StratMamba across sequence lengths">
  <figcaption>Normalized training reward across sequence lengths L ∈ {3, 5, 8, 12}. StratMamba consistently converges fastest and reaches near-optimal performance across horizons.</figcaption>
</figure>

## Citation

*Published at IROS 2026. The paper is available on [IEEE Xplore](https://ieeexplore.ieee.org/abstract/document/11776446/).*

<pre class="bibtex"><code>@inproceedings{wu2026stratmamba,
  title     = {StratMamba: Strategic and Reactive Stream Partitioning for Path-Efficient LiDAR-Based Obstacle Avoidance},
  author    = {Wu, Hung-Chieh and Zhang, Xiaopan and Sinaei, Kasra and Abnavi, Ryan and
               Weerakoon, Kasun and Bradley, Christopher and Fakoorian, Seyed and Li, Jiachen and Ebeigbe, Donald},
  booktitle = {IEEE/RSJ International Conference on Intelligent Robots and Systems (IROS)},
  year      = {2026}
}</code></pre>
