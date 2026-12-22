---
layout: page
permalink: /repositories/
title: Repositories
description: Selected GitHub repositories and research code.
nav: false
nav_order: 8
# Page text, read by theme/_includes/repositories_page/list.liquid (shared with repositories.es.md).
# The list of repositories and their dates are in content/_data/repositories.yml.
profile_heading: GitHub Profile
profile_text: Main GitHub profile and research code repositories.
profile_link_label: GitHub profile of # followed by the user name
octocat_alt: GitHub Octocat logo
repos_heading: Selected Repositories
repo_descriptions: # shown under each repository, keyed by its name on GitHub
  male-cns-napari-viewer: "Interactive napari viewer for the Janelia FlyEM Male CNS connectome, combining streamed electron microscopy, neuropil labels, and neuron skeletons and somas without downloading the complete EM volume."
  trexdata_to_movement: "Converts TRex CSV exports of Drosophila larval trajectories into Movement datasets, with configurable quality checks, trajectory filtering, plots, and quality-control reports."
  Wilson-Cowan-Hemispheric-Coupling: 'Repository to replicate the work called <em>"Hemispheric-Specific Coupling Improves Modeling of Functional Connectivity Using Wilson-Cowan Dynamics"</em>.'
  The-Role-of-Connection-Density-in-an-Adaptive-Network-with-Chaotic-Units: 'Repository to replicate the work called <em>"The Role of Connection Density in Adaptive Networks with Chaotic Units"</em>.'
---

{% include repositories_page/list.liquid %}
