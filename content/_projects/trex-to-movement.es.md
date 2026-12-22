---
layout: page
lang: es
permalink: /projects/trex-to-movement/ # same address as the English page; polyglot adds /es/
title: "De datos de TRex a Movement"
description: "Conversión de datos de seguimiento de larvas a conjuntos de datos de Movement, con control de calidad de trayectorias, filtrado e informes. UCL Summer School, 2026."
importance: -2
category: "Research & Reference Figures"
img: /assets/img/projects/trex-to-movement/raw-filtered-trajectories.png
hero_img: /assets/img/projects/larval-behavior/dataset-snapshot.png
image_zoom_title: "Trayectorias larvales crudas y filtradas en el flujo de TRex a Movement"
figure_captions:
  - 'Resumen del conjunto de datos: ensayos con larvas de <em>Drosophila</em> solitarias y en grupo, seguidas con TRex. Datos provistos por Katrin Vogt y Akhila Mudunuri, Universidad de Konstanz. <a href="https://doi.org/10.48606/f2edp3nxb0mmddgj">Conjunto de datos (Mudunuri y Vogt, 2025; CC BY 4.0)</a> · <a href="https://doi.org/10.1126/sciadv.ady0750">Artículo (Mudunuri, Zadigue-Dubé y Vogt, 2026)</a>.'
---

Durante la UCL Summer School de 2026 implementé un flujo de trabajo que convierte los archivos CSV de trayectorias de TRex en conjuntos de datos compatibles con Movement, un paquete de Python. Usé datos de seguimiento de larvas para conectar la carga de los datos con el control de calidad, el filtrado y la inspección visual.

El código y las instrucciones de uso están en [GitHub](https://github.com/plussramiro/trexdata_to_movement).

### Qué hace la herramienta

El cargador alinea a los individuos por número de fotograma, convierte las coordenadas del centroide en un arreglo de posiciones y llama a `movement.io.load_poses.from_numpy` para crear un `xarray.Dataset`. Conserva las trayectorias crudas y deja el control de calidad y el filtrado propios de cada experimento para una etapa separada.

El flujo configurable selecciona una ventana de análisis, detecta fotogramas faltantes y saltos sospechosos entre huecos, y filtra las trayectorias que se conservan. Genera gráficos de trayectorias, comparaciones entre datos crudos y filtrados, y resúmenes en CSV del conjunto de datos y de las decisiones de control de calidad.

<a href="{{ '/assets/img/projects/trex-to-movement/workflow.png' | relative_url }}" data-image-zoomable data-image-title="Flujo de TRex a Movement">
  <img src="{{ '/assets/img/projects/trex-to-movement/workflow.png' | relative_url }}" class="img-fluid rounded" alt="Flujo de trabajo desde los archivos CSV de TRex hasta la conversión, el control de calidad, el filtrado y los informes" loading="lazy">
</a>
<p class="caption">Diagrama del flujo de trabajo de mi presentación en UCL. Haga clic para ampliar.</p>

<a href="{{ '/assets/img/projects/trex-to-movement/raw-filtered-trajectories.png' | relative_url }}" data-image-zoomable data-image-title="Trayectorias larvales crudas y filtradas">
  <img src="{{ '/assets/img/projects/trex-to-movement/raw-filtered-trajectories.png' | relative_url }}" class="img-fluid rounded" alt="Trayectorias X e Y crudas y filtradas en un ensayo grupal" loading="lazy">
</a>
<p class="caption">Ejemplo de un ensayo grupal antes y después del control de calidad y el filtrado de trayectorias. Las columnas muestran los datos crudos y filtrados; las filas, las posiciones X e Y a lo largo del tiempo.</p>

### Configuración de ejemplo

Para el conjunto de datos de larvas, el ejemplo analiza el intervalo de 20 a 860 segundos, excluye las trayectorias con más de un 10&nbsp;% de fotogramas faltantes o con transiciones sospechosas entre huecos, interpola huecos de hasta 3 fotogramas y aplica una mediana móvil de 5 fotogramas. Estos parámetros son configurables y propios de este ejemplo.

<a href="{{ '/assets/img/projects/trex-to-movement/trajectory-quality-control.png' | relative_url }}" data-image-zoomable data-image-title="Ejemplo de control de calidad de una trayectoria individual">
  <img src="{{ '/assets/img/projects/trex-to-movement/trajectory-quality-control.png' | relative_url }}" class="img-fluid rounded" alt="Informe de control de calidad con las series de coordenadas de una larva y su trayectoria espacial filtrada" loading="lazy">
</a>
<p class="caption">Ejemplo de una trayectoria incluida, con su ventana de análisis y su recorrido espacial.</p>

### Datos y trabajos relacionados

Los datos de ejemplo provienen de [Mudunuri y Vogt (2025), Social behavior in Drosophila larva](https://doi.org/10.48606/f2edp3nxb0mmddgj), Universidad de Konstanz, y se distribuyen bajo licencia CC BY 4.0. La publicación asociada es [Mudunuri, Zadigue-Dubé y Vogt (2026)](https://doi.org/10.1126/sciadv.ady0750).

Mi [proyecto sobre comportamiento individual y grupal]({{ '/projects/larval-individual-group-behavior/' | relative_url }}) aborda, con estos mismos datos, las preguntas sobre el comportamiento y los modelos de caminata aleatoria.

El código del flujo de trabajo y las instrucciones de uso están disponibles en [GitHub](https://github.com/plussramiro/trexdata_to_movement).
