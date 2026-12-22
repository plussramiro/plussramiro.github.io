---
# Spanish version of media.md (same permalink + lang: es -> published at /es/media/)
layout: page
lang: es
permalink: /media/
title: Prensa
description: Entrevistas, notas institucionales y videos de divulgación.
nav: false
nav_order: 6
styles_include: media_page/styles.css # page CSS, shared with media.md
---

<div class="media-toolbar bibsearch-input-wrap">
  <i class="fa-solid fa-magnifying-glass bibsearch-icon" aria-hidden="true"></i>
  <input
    type="text"
    id="media-search"
    class="search bibsearch-form-input"
    spellcheck="false"
    autocomplete="off"
    placeholder="Buscar en prensa..."
  >
</div>

<div class="publications media-publications">
  <section class="media-year-group" data-media-year="2026">
    <h2 class="bibliography">2026</h2>
    <div class="media-list">
      <article
        class="media-card media-card--vertical"
        data-media-search="2026 instagram itba minilabs divulgación estudiantes secundarios escuela laboratorios clases vocación carreras"
      >
        <div class="media-card__embed">
          <div class="media-instagram-frame">
            <iframe
              src="https://www.instagram.com/p/DVjnXkxD_Sd/embed"
              title="MiniLabs ITBA"
              loading="lazy"
              allowfullscreen
            ></iframe>
          </div>
        </div>
        <div class="media-card__body">
          <p class="media-card__meta">Instagram | ITBA</p>
          <h3 class="media-card__title">MiniLabs ITBA</h3>
          <p class="media-card__desc">
            Actividad de divulgación para que estudiantes secundarios recorran laboratorios y clases, y exploren su vocación.
          </p>
          <a
            class="media-card__link"
            href="https://www.instagram.com/p/DVjnXkxD_Sd/"
            target="_blank"
            rel="noopener noreferrer"
          >Ver en Instagram</a>
        </div>
      </article>
    </div>
  </section>

  <section class="media-year-group" data-media-year="2025">
    <h2 class="bibliography">2025</h2>
    <div class="media-list">
      <article
        class="media-card media-card--horizontal"
        id="donor-appreciation-2025" style="scroll-margin-top: 90px" data-media-search="2025 youtube itba encuentro evento agradecimiento donantes video institucional"
      >
        <div class="media-card__embed">
          <div class="ratio ratio-16x9">
            <iframe
              src="https://www.youtube.com/embed/JZdNWdHK-XQ"
              title="Encuentro de agradecimiento a donantes 2025"
              loading="lazy"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowfullscreen
            ></iframe>
          </div>
        </div>
        <div class="media-card__body">
          <p class="media-card__meta">YouTube | ITBA</p>
          <h3 class="media-card__title">Encuentro de agradecimiento a donantes 2025</h3>
          <p class="media-card__desc">
            Video institucional del evento, con actividades académicas y de laboratorio.
          </p>
          <a
            class="media-card__link"
            href="https://www.youtube.com/watch?v=JZdNWdHK-XQ"
            target="_blank"
            rel="noopener noreferrer"
          >Ver en YouTube</a>
        </div>
      </article>
    </div>
  </section>
</div>

{% include media_page/search.liquid %}
