---
layout: page
lang: es
permalink: /projects/larval-individual-group-behavior/ # same address as the English page; polyglot adds /es/
title: "Comportamiento individual y grupal en larvas de Drosophila"
description: "Comparación de la exploración y la dispersión de larvas con trayectorias empíricas y modelos de caminata aleatoria. Konstanz Summer School, 2026."
importance: -1
new_row_after: true
category: "Research & Reference Figures"
img: /assets/img/projects/larval-behavior/spatial-occupancy.png
hero_img: /assets/img/projects/larval-behavior/dataset-snapshot.png
image_zoom_title: "Ocupación espacial de larvas de Drosophila solitarias y en grupo"
figure_captions:
  - 'Resumen del conjunto de datos: ensayos con larvas de Drosophila solitarias y en grupo, seguidas con TRex. Datos provistos por Katrin Vogt y Akhila Mudunuri, Universidad de Konstanz. <a href="https://doi.org/10.48606/f2edp3nxb0mmddgj">Conjunto de datos (Mudunuri y Vogt, 2025; CC BY 4.0)</a> · <a href="https://doi.org/10.1126/sciadv.ady0750">Artículo (Mudunuri, Zadigue-Dubé y Vogt, 2026)</a>.'
---

Desarrollé este proyecto durante la Konstanz Summer School on Collective Behavior, en agosto de 2026. Analicé cómo las larvas de _Drosophila_ exploran una arena cuando están solas y cuando están en grupo, y me pregunté qué parte de la dispersión observada en los grupos puede explicarse por el movimiento independiente de cada larva.

### Datos y análisis

El conjunto de datos contiene 30 ensayos con larvas solitarias y 8 ensayos grupales de 15 larvas cada uno, seguidos con TRex a 1 fotograma por segundo durante unos 900 segundos. Los datos fueron provistos por Katrin Vogt y Akhila Mudunuri, de la Universidad de Konstanz.

Verifiqué la calidad del seguimiento, excluí los fotogramas faltantes y los saltos de centroide inverosímiles, y comparé la ocupación espacial, la distancia al centro de la arena y la separación entre individuos. En estos análisis, las larvas solitarias permanecieron más concentradas alrededor de la zona donde fueron colocadas, mientras que los grupos se dispersaron más rápido y ocuparon un área más amplia.

<a href="{{ '/assets/img/projects/larval-behavior/spatial-occupancy.png' | relative_url }}" data-image-zoomable data-image-title="Ocupación espacial de larvas solitarias y en grupo">
  <img src="{{ '/assets/img/projects/larval-behavior/spatial-occupancy.png' | relative_url }}" class="img-fluid rounded" alt="Mapas de calor de ocupación espacial que comparan larvas solitarias y en grupo" loading="lazy">
</a>
<p class="caption">Mapas de calor de ocupación espacial de mi análisis de los ensayos con larvas solitarias y en grupo.</p>

### Modelado del movimiento individual y grupal

Construí modelos empíricos de caminata aleatoria a partir de las longitudes de paso y los ángulos de giro de las larvas solitarias. Comparé tres variantes: el muestreo independiente, el muestreo conjunto de paso y giro, y el remuestreo de secuencias consecutivas de movimiento para conservar las correlaciones temporales. Luego inicialicé caminantes simulados independientes con configuraciones tomadas de los ensayos grupales.

Conservar las correlaciones temporales mejoró la descripción del movimiento solitario. Los caminantes independientes reprodujeron en parte la separación que los grupos alcanzan más tarde, pero no la rápida dispersión inicial. Esto sugiere que podrían hacer falta interacciones explícitas para explicar ese comportamiento temprano, aunque no permite identificar un mecanismo de interacción específico.

<a href="{{ '/assets/img/projects/larval-behavior/solitary-and-grouped-larvae.png' | relative_url }}" data-image-zoomable data-image-title="Comparación esquemática de larvas solitarias y en grupo">
  <img src="{{ '/assets/img/projects/larval-behavior/solitary-and-grouped-larvae.png' | relative_url }}" class="img-fluid rounded" style="background-color: white" alt="Esquema de larvas solitarias y en grupo con trayectorias de ejemplo" loading="lazy">
</a>
<p class="caption">Ilustración conceptual de mi presentación; las trayectorias son esquemáticas.</p>

### Datos y trabajos relacionados

- [Conjunto de datos original: Social behavior in Drosophila larva, Mudunuri y Vogt (2025)](https://doi.org/10.48606/f2edp3nxb0mmddgj), distribuido bajo licencia CC BY 4.0.
- [Mudunuri, Zadigue-Dubé y Vogt (2026), Multimodal social context modulates larval behavior in Drosophila](https://doi.org/10.1126/sciadv.ady0750).
- [Proyecto relacionado: De datos de TRex a Movement]({{ '/projects/trex-to-movement/' | relative_url }}), mi flujo de trabajo para convertir y procesar estos datos de seguimiento.
