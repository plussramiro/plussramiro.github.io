// get the ninja-keys element
const ninja = document.querySelector('ninja-keys');

// add the home and posts menu items
ninja.data = [{
    id: "nav-sobre-mí",
    title: "Sobre mí",
    section: "Menú",
    handler: () => {
      window.location.href = "/es/";
    },
  },{id: "nav-proyectos",
          title: "Proyectos",
          description: "Proyectos de investigación y desarrollo en neurociencia computacional, conectómica y robótica corporizada.",
          section: "Menú",
          handler: () => {
            window.location.href = "/es/projects/";
          },
        },{id: "nav-publicaciones",
          title: "Publicaciones",
          description: "Publicaciones (con revisión por pares y preprints) en neurociencia computacional, conectómica y robótica bioinspirada.",
          section: "Menú",
          handler: () => {
            window.location.href = "/es/publications/";
          },
        },{id: "nav-experiencia-en-investigación",
          title: "Experiencia en investigación",
          description: "",
          section: "Menú",
          handler: () => {
            window.location.href = "/es/research-experience/";
          },
        },{id: "nav-cv",
          title: "CV",
          description: "CV en línea con enlaces a cada sección. El PDF descargable está en inglés.",
          section: "Menú",
          handler: () => {
            window.location.href = "/es/cv/";
          },
        },{id: "dropdown-repositorios",
              title: "Repositorios",
              description: "",
              section: "Dropdown",
              handler: () => {
                window.location.href = "/es/repositories/";
              },
            },{id: "dropdown-docencia",
              title: "Docencia",
              description: "",
              section: "Dropdown",
              handler: () => {
                window.location.href = "/es/teaching/";
              },
            },{id: "dropdown-prensa",
              title: "Prensa",
              description: "",
              section: "Dropdown",
              handler: () => {
                window.location.href = "/es/media/";
              },
            },{id: "dropdown-blog",
              title: "Blog",
              description: "",
              section: "Dropdown",
              handler: () => {
                window.location.href = "/es/blog/";
              },
            },{id: "dropdown-afiliaciones",
              title: "Afiliaciones",
              description: "",
              section: "Dropdown",
              handler: () => {
                window.location.href = "/es/affiliations/";
              },
            },{id: "projects-redes-adaptativas-con-unidades-caóticas",
          title: 'Redes adaptativas con unidades caóticas',
          description: "Estudio de cómo la densidad de conexiones influye en la sincronización, la integración y la organización modular de redes dinámicas adaptativas.",
          section: "Proyectos",handler: () => {
              window.location.href = "/es/projects/adaptive-chaotic-networks/";
            },},{id: "projects-cnscope-visor-del-conectoma-male-cns",
          title: 'CNScope: visor del conectoma Male CNS',
          description: "Exploración interactiva del conectoma Male CNS de Drosophila en napari. Track BrainGlobe, UCL Summer School, 2026.",
          section: "Proyectos",handler: () => {
              window.location.href = "/es/projects/cnscope/";
            },},{id: "projects-robótica-corporizada-guiada-por-conectomas",
          title: 'Robótica corporizada guiada por conectomas',
          description: "Construcción de arquitecturas de control robótico a partir de conectomas biológicos para estudiar la autonomía, la propiocepción y la retroalimentación sensoriomotora.",
          section: "Proyectos",handler: () => {
              window.location.href = "/es/projects/connectome-driven-robotics/";
            },},{id: "projects-modelo-hemisférico-de-campo-medio-dinámico",
          title: 'Modelo hemisférico de campo medio dinámico',
          description: "Extensión de campo medio dinámico del modelado de cerebro completo con acoplamiento específico por hemisferio.",
          section: "Proyectos",handler: () => {
              window.location.href = "/es/projects/dmf-hemispheric/";
            },},{id: "projects-organización-de-circuitos-motores-en-larvas-y-adultos-de-drosophila",
          title: 'Organización de circuitos motores en larvas y adultos de Drosophila',
          description: "Comparación de los circuitos motores de larvas y adultos para explorar cómo la organización neuronal sustenta la locomoción. Colaboración de investigación con Jimena Berni en la Universidad de Sussex.",
          section: "Proyectos",handler: () => {
              window.location.href = "/es/projects/drosophila-motor-circuits/";
            },},{id: "projects-comportamiento-individual-y-grupal-en-larvas-de-drosophila",
          title: 'Comportamiento individual y grupal en larvas de Drosophila',
          description: "Comparación de la exploración y la dispersión de larvas con trayectorias empíricas y modelos de caminata aleatoria. Konstanz Summer School, 2026.",
          section: "Proyectos",handler: () => {
              window.location.href = "/es/projects/larval-individual-group-behavior/";
            },},{id: "projects-modelo-robótico-animatrónico-demostración-de-cabeza-y-torso",
          title: 'Modelo robótico animatrónico | Demostración de cabeza y torso',
          description: "Etapa del modelo robótico animatrónico que integra ojos, cuello, hombros y codos con control PS2.",
          section: "Proyectos",handler: () => {
              window.location.href = "/es/projects/robotics-animatronic-head-torso/";
            },},{id: "projects-modelo-robótico-animatrónico-sacadas-de-ambos-ojos-y-parpadeo",
          title: 'Modelo robótico animatrónico | Sacadas de ambos ojos y parpadeo',
          description: "Etapa del modelo robótico animatrónico centrada en las sacadas de ambos ojos y el parpadeo coordinado.",
          section: "Proyectos",handler: () => {
              window.location.href = "/es/projects/robotics-dual-eye-saccades/";
            },},{id: "projects-modelo-robótico-hexápodo-marchas-trípode-ripple-y-wave",
          title: 'Modelo robótico hexápodo | Marchas (trípode, ripple y wave)',
          description: "Etapa intermedia del modelo robótico hexápodo, centrada en experimentos con las marchas trípode, ripple y wave.",
          section: "Proyectos",handler: () => {
              window.location.href = "/es/projects/robotics-hexapod-gaits/";
            },},{id: "projects-modelo-robótico-hexápodo-control-con-joystick-y-movimientos-naturales",
          title: 'Modelo robótico hexápodo | Control con joystick y movimientos naturales',
          description: "Última versión del modelo robótico hexápodo, con control por joystick y primitivas de movimiento natural.",
          section: "Proyectos",handler: () => {
              window.location.href = "/es/projects/robotics-hexapod-natural-motions/";
            },},{id: "projects-modelo-robótico-mecanum-control-omnidireccional",
          title: 'Modelo robótico mecanum | Control omnidireccional',
          description: "Modelo robótico con ruedas mecanum para movimiento omnidireccional, con control por joystick PS2 y sensado ultrasónico.",
          section: "Proyectos",handler: () => {
              window.location.href = "/es/projects/robotics-mecanum-omni/";
            },},{id: "projects-modelo-robótico-hexápodo-calibración-de-servos-y-primeros-pasos",
          title: 'Modelo robótico hexápodo | Calibración de servos y primeros pasos',
          description: "Etapa inicial del modelo robótico hexápodo: ajuste del offset de los servos y primeros pasos de marcha.",
          section: "Proyectos",handler: () => {
              window.location.href = "/es/projects/robotics-single-leg-calibration/";
            },},{id: "projects-modelo-robótico-de-theo-jansen",
          title: 'Modelo robótico de Theo Jansen',
          description: "Prototipo de mecanismo caminante inspirado en Theo Jansen, accionado por servos de rotación continua.",
          section: "Proyectos",handler: () => {
              window.location.href = "/es/projects/robotics-strandbeest-walker/";
            },},{id: "projects-robot-de-dos-ruedas-con-evasión-de-obstáculos",
          title: 'Robot de dos ruedas con evasión de obstáculos',
          description: "Controlador inspirado en Braitenberg, con sensores ultrasónicos y de luz.",
          section: "Proyectos",handler: () => {
              window.location.href = "/es/projects/robotics-two-wheel-obstacle-avoidance/";
            },},{id: "projects-de-datos-de-trex-a-movement",
          title: 'De datos de TRex a Movement',
          description: "Conversión de datos de seguimiento de larvas a conjuntos de datos de Movement, con control de calidad de trayectorias, filtrado e informes. UCL Summer School, 2026.",
          section: "Proyectos",handler: () => {
              window.location.href = "/es/projects/trex-to-movement/";
            },},{id: "projects-modelo-hemisférico-de-wilson-cowan",
          title: 'Modelo hemisférico de Wilson-Cowan',
          description: "Modelado de la conectividad funcional en reposo con acoplamiento intra- e interhemisférico asimétrico.",
          section: "Proyectos",handler: () => {
              window.location.href = "/es/projects/wilson-cowan-hemispheric/";
            },},{
        id: 'social-cv',
        title: 'CV',
        section: 'Perfiles',
        handler: () => {
          window.open("/%7B%22value%22=%3E%22/assets/pdf/Pluss_Ramiro_CV.pdf%22,%20%22logo%22=%3E%22ai%20ai-cv-square%22%7D", "_blank");
        },
      },{
        id: 'social-email',
        title: 'Email',
        section: 'Perfiles',
        handler: () => {
          window.open("mailto:%72%70%6C%75%73%73@%69%74%62%61.%65%64%75.%61%72", "_blank");
        },
      },{
        id: 'social-scholar',
        title: 'Google Scholar',
        section: 'Perfiles',
        handler: () => {
          window.open("https://scholar.google.com/citations?user=vetLrfkAAAAJ", "_blank");
        },
      },{
        id: 'social-github',
        title: 'GitHub',
        section: 'Perfiles',
        handler: () => {
          window.open("https://github.com/plussramiro", "_blank");
        },
      },{
        id: 'social-linkedin',
        title: 'LinkedIn',
        section: 'Perfiles',
        handler: () => {
          window.open("https://www.linkedin.com/in/ramiropluss", "_blank");
        },
      },{
        id: 'social-orcid',
        title: 'ORCID',
        section: 'Perfiles',
        handler: () => {
          window.open("https://orcid.org/0009-0000-6502-0668", "_blank");
        },
      },{
        id: 'social-researchgate',
        title: 'ResearchGate',
        section: 'Perfiles',
        handler: () => {
          window.open("https://www.researchgate.net/profile/Ramiro-Pluess/", "_blank");
        },
      },{
        id: 'social-itba_thesis',
        title: 'ITBA: tesis doctoral en curso',
        section: 'Perfiles',
        handler: () => {
          window.open("https://investigacion.itba.edu.ar/tesis-en-curso/#:~:text=Modelos%20computacionales%20y%20rob%C3%B3ticos%20para%20la%20propiocepci%C3%B3n", "_blank");
        },
      },{
        id: 'social-conicet_profile',
        title: 'CONICET: perfil de investigador',
        section: 'Perfiles',
        handler: () => {
          window.open("https://bicyt.conicet.gov.ar/fichas/p/ramiro-pluss", "_blank");
        },
      },{
      id: 'light-theme',
      title: 'Modo claro',
      description: 'Usar los colores claros del sitio',
      section: 'Apariencia',
      handler: () => {
        setThemeSetting("light");
      },
    },
    {
      id: 'dark-theme',
      title: 'Modo oscuro',
      description: 'Usar los colores oscuros del sitio',
      section: 'Apariencia',
      handler: () => {
        setThemeSetting("dark");
      },
    },
    {
      id: 'system-theme',
      title: 'Modo del sistema',
      description: 'Seguir el modo claro u oscuro del dispositivo',
      section: 'Apariencia',
      handler: () => {
        setThemeSetting("system");
      },
    },];
