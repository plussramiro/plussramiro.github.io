---
layout: page
lang: es
permalink: /projects/cnscope/ # same address as the English page; polyglot adds /es/
title: "CNScope: visor del conectoma Male CNS"
description: "Exploración interactiva del conectoma Male CNS de Drosophila en napari. Track BrainGlobe, UCL Summer School, 2026."
importance: -3
category: "Research & Reference Figures"
img: /assets/img/projects/cnscope/viewer-demo.gif
hero_img: /assets/img/projects/cnscope/male-cns-dataset.png
image_zoom_title: "CNScope: visualización de neurópilos y exploración de secciones anatómicas de EM"
figure_captions:
  - 'Resumen del conjunto de datos FlyEM Male CNS v1.0, de mi presentación en UCL. Conjunto de datos e imágenes originales: Janelia FlyEM y colaboradores. <a href="https://www.janelia.org/project-team/flyem/male-cns-connectome">Conjunto de datos, publicación y acceso a los datos</a> (CC BY).'
---

Desarrollé CNScope durante el track BrainGlobe de la UCL Summer School de 2026. El visor reúne etiquetas anatómicas, morfologías neuronales seleccionadas e imágenes de microscopía electrónica (EM, por su sigla en inglés) en un espacio de coordenadas común de napari, lo que permite explorar el conectoma Male CNS a distintas escalas espaciales.

El código, la configuración y las instrucciones de uso están en [GitHub](https://github.com/plussramiro/male-cns-napari-viewer).

### Conjunto de datos y motivación

El conjunto de datos Male CNS de Janelia FlyEM abarca el cerebro central, los lóbulos ópticos y el cordón nervioso ventral de un macho adulto de _Drosophila melanogaster_. Su gran volumen de EM hace poco práctico descargar y cargar el arreglo completo en resolución nativa para explorarlo localmente.

Implementé el acceso remoto con TensorStore y Dask, de modo que el visor solicita solo los bloques de datos que necesita la vista actual. Así es posible explorar los datos sin descargar el volumen de EM completo.

### Exploración interactiva

El visor combina las etiquetas de neurópilos del cerebro y del cordón nervioso ventral con esqueletos y somas de neuronas seleccionadas. Permite una vista general de la EM en 3D y una inspección en 2D a múltiples escalas. Una capa más rápida, con contraste realzado, facilita la navegación, mientras que la capa de EM original sigue disponible para inspeccionar las intensidades originales.

<a href="{{ '/assets/img/projects/cnscope/viewer-demo.gif' | relative_url }}" data-image-zoomable data-image-title="Demo de CNScope: secciones anatómicas, no instantes de tiempo">
  <img src="{{ '/assets/img/projects/cnscope/viewer-demo.gif' | relative_url }}" class="img-fluid rounded" alt="Demo animada de CNScope que muestra neurópilos coloreados y un recorrido por secciones de microscopía electrónica" loading="lazy">
</a>
<p class="caption">Exploración interactiva de los neurópilos y las secciones de EM del Male CNS. La animación recorre secciones anatómicas en el espacio; no muestra actividad neuronal a lo largo del tiempo.</p>

### Flujo de trabajo

Alineé las segmentaciones de neurópilos, los esqueletos y somas neuronales y la EM multiescala como capas de napari de tipo Labels, Vectors, Points e Image. Las resoluciones configurables y una caché compartida de tamaño acotado ayudan a manejar el acceso remoto a los datos durante la exploración.

<a href="{{ '/assets/img/projects/cnscope/workflow.png' | relative_url }}" data-image-zoomable data-image-title="Flujo de visualización multimodal de CNScope">
  <img src="{{ '/assets/img/projects/cnscope/workflow.png' | relative_url }}" class="img-fluid rounded" alt="Flujo de trabajo que combina en napari etiquetas de neurópilos, morfologías neuronales seleccionadas y EM con acceso remoto" loading="lazy">
</a>
<p class="caption">Flujo de trabajo de mi presentación en el track BrainGlobe. El diagrama muestra la configuración de ejemplo usada para la demostración; los parámetros del visor son configurables.</p>

### Fuentes y trabajos relacionados

- [Conectoma Male CNS: conjunto de datos, publicación y herramientas de acceso](https://www.janelia.org/project-team/flyem/male-cns-connectome). Datos adquiridos, reconstruidos y anotados por Janelia FlyEM, el Cambridge Drosophila Connectomics Group / MRC LMB y Google Research; distribuidos bajo licencia CC BY.
- Repositorio del visor de napari para Male CNS en [GitHub](https://github.com/plussramiro/male-cns-napari-viewer), con instrucciones de instalación y atribución de los datos.
- [De datos de TRex a Movement]({{ '/projects/trex-to-movement/' | relative_url }}), mi otro proyecto de UCL, centrado en datos de seguimiento del comportamiento.
