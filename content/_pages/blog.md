---
layout: default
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
# Page text, read by theme/_includes/blog_page/list.liquid (shared with blog.es.md)
blog_heading: Research Notes
blog_subheading: Short essays and technical reflections on connectomics, neural dynamics, motor control, and bio-inspired robotics.
---

{% include blog_page/list.liquid %}
