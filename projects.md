---
layout: default
title: "Projects"
wide: true
---

<h1 class="proj-h1">Projects</h1>

{%- assign labels = "navigation:Navigation Policy|observation:Observation|locomotion:Locomotion Policy|environment:Robot and Environment|estimation:State Estimation" | split: "|" %}

<div class="loop-layout">
{%- for pair in labels %}
{%- assign kv = pair | split: ":" %}{% assign b = kv[0] %}
{%- assign items = site.data.projects | where: "block", b %}
  <section class="loop-slot loop-slot--{{ b }} proj-group proj-group--{{ b }}" id="{{ b }}" data-block="{{ b }}">
    <p class="proj-block"><span class="proj-chip"></span>{{ kv[1] }}</p>
    <div class="slot-tiles">
    {%- for p in items %}{% include project-tile.html p=p vertical=true %}{% endfor %}
    </div>
  </section>
{%- endfor %}
{%- assign bridge = site.data.projects | where: "block", "locomotion+environment" %}
{%- if bridge.size > 0 %}
  <section class="loop-slot loop-slot--bridge proj-group proj-group--bridge" id="energy" data-block="locomotion environment">
    <p class="proj-block"><span class="proj-chip"></span>Locomotion Policy + Robot and Environment</p>
    <div class="slot-tiles">
    {%- for p in bridge %}{% include project-tile.html p=p vertical=true %}{% endfor %}
    </div>
  </section>
{%- endif %}
  <div class="loop-map">
{% include research-map.html %}
  </div>
</div>

<h2 class="proj-section" id="other">Other Projects</h2>
<div class="other-grid proj-group--other">
{%- assign others = site.data.projects | where: "block", "other" %}
{%- for p in others %}{% include project-tile.html p=p vertical=true %}{% endfor %}
</div>
