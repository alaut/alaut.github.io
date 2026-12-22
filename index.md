---
layout: default
title: Home
---

<section class="hero">
  <div>
    <h1>{{ site.title }}</h1>
    <p>{{ site.description }}</p>
  </div>
  <figure><canvas id="mode" role="img" aria-label="Rotating TE22,6 cavity mode"></canvas><figcaption>Rotating TE<sub>22,6</sub> cavity mode, axial magnetic field</figcaption></figure>
</section>

<h2 id="projects">Projects</h2>
<ul class="list">
  <li><a href="https://alaut.github.io/sylt">sylt</a><p>A longitudinal tracker for modeling synchrotron beam dynamics with intensity effects.</p></li>
  <li><a href="https://alaut.github.io/apres">apres</a><p>A toolkit used to reconstruct accelerator apertures using ray-casting.</p></li>
  <li><a href="https://alaut.github.io/filter-pack/">filter-pack</a><p>A toolkit used to characterize the X-ray energy spectrum of Thomson photons by transmission analysis through a filter pack on a single shot basis.</p></li>
  <li><a href="https://alaut.github.io/glib">glib</a><p>A preliminary toolkit intended to standardize the research and development of high frequency quasi-optical mode converters for high power gyrotrons.</p></li>
</ul>

<h2 id="notes">Notes</h2>
<ul class="list">
{% for item in site.notes %}{% if item.url contains 'yolo' %}{% continue %}{% endif %}  <li><a href="{{ item.url | relative_url }}">{{ item.title }}</a></li>
{% endfor %}</ul>

<script src="{{ '/assets/mode.js' | relative_url }}"></script>
