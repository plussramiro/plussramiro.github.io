---
# Spanish version of blog.md (same permalink + lang: es -> published at /es/blog/).
# The Spanish post titles and descriptions are in each post (title_es, description_es).
layout: default
lang: es
permalink: /blog/
title: Blog
nav: false
nav_order: 10
pagination:
  enabled: true
  collection: posts
  permalink: /page/:num/
  per_page: 5
  sort_field: date
  sort_reverse: true
  trail:
    before: 1 # The number of links before the current page
    after: 3 # The number of links after the current page
blog_heading: Notas de investigación
blog_subheading: Ensayos breves y reflexiones técnicas sobre conectómica, dinámica neuronal, control motor y robótica bioinspirada.
blog_note: Los textos completos están publicados en LinkedIn, en inglés.
---

{% include blog_page/list.liquid %}
