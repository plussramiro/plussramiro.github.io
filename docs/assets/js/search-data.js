// get the ninja-keys element
const ninja = document.querySelector('ninja-keys');

// add the home and posts menu items
ninja.data = [{
    id: "nav-about",
    title: "About",
    section: "Navigation",
    handler: () => {
      window.location.href = "/";
    },
  },{id: "nav-projects",
          title: "Projects",
          description: "Research and development projects across computational neuroscience, connectomics, and embodied robotics.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/projects/";
          },
        },{id: "nav-publications",
          title: "Publications",
          description: "Publications (peer-reviewed and preprints) in computational neuroscience, connectomics, and bioinspired robotics.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/publications/";
          },
        },{id: "nav-research-experience",
          title: "Research Experience",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/research-experience/";
          },
        },{id: "nav-cv",
          title: "CV",
          description: "Online CV with section anchors, plus PDF download.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/cv/";
          },
        },{id: "dropdown-repositories",
              title: "Repositories",
              description: "",
              section: "Dropdown",
              handler: () => {
                window.location.href = "/repositories/";
              },
            },{id: "dropdown-teaching",
              title: "Teaching",
              description: "",
              section: "Dropdown",
              handler: () => {
                window.location.href = "/teaching/";
              },
            },{id: "dropdown-media",
              title: "Media",
              description: "",
              section: "Dropdown",
              handler: () => {
                window.location.href = "/media/";
              },
            },{id: "dropdown-blog",
              title: "Blog",
              description: "",
              section: "Dropdown",
              handler: () => {
                window.location.href = "/blog/";
              },
            },{id: "dropdown-affiliations",
              title: "Affiliations",
              description: "",
              section: "Dropdown",
              handler: () => {
                window.location.href = "/affiliations/";
              },
            },{id: "projects-adaptive-networks-with-chaotic-units",
          title: 'Adaptive Networks with Chaotic Units',
          description: "Studying how connection density shapes synchronization, integration, and modular organization in adaptive dynamical networks.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/adaptive-chaotic-networks/";
            },},{id: "projects-cnscope-male-cns-connectome-viewer",
          title: 'CNScope: Male CNS Connectome Viewer',
          description: "Interactive exploration of the Drosophila Male CNS connectome in napari. BrainGlobe track, UCL Summer School, 2026.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/cnscope/";
            },},{id: "projects-connectome-driven-embodied-robotics",
          title: 'Connectome-Driven Embodied Robotics',
          description: "Building robotic control architectures from biological connectomes to study autonomy, proprioception, and sensorimotor feedback.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/connectome-driven-robotics/";
            },},{id: "projects-hemispheric-dynamic-mean-field-model",
          title: 'Hemispheric Dynamic Mean Field Model',
          description: "Dynamic mean field extension of hemispheric-specific whole-brain modeling.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/dmf-hemispheric/";
            },},{id: "projects-motor-circuit-organization-in-larval-and-adult-drosophila",
          title: 'Motor Circuit Organization in Larval and Adult Drosophila',
          description: "Comparing larval and adult motor circuits to explore how neural organization supports locomotion. Research collaboration with Jimena Berni at the University of Sussex.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/drosophila-motor-circuits/";
            },},{id: "projects-individual-and-group-behavior-in-drosophila-larvae",
          title: 'Individual and Group Behavior in Drosophila Larvae',
          description: "Comparing larval exploration and dispersal with empirical trajectories and random-walk models. Konstanz Summer School, 2026.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/larval-individual-group-behavior/";
            },},{id: "projects-animatronic-robotic-model-head-torso-demo",
          title: 'Animatronic Robotic Model | Head + torso demo',
          description: "Animatronic Robotic Model stage integrating eyes, neck, shoulders, and elbows with PS2 control.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/robotics-animatronic-head-torso/";
            },},{id: "projects-animatronic-robotic-model-dual-eye-saccades-amp-blink",
          title: 'Animatronic Robotic Model | Dual-eye saccades &amp;amp; blink',
          description: "Animatronic Robotic Model stage focused on dual-eye saccades and coordinated blinking.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/robotics-dual-eye-saccades/";
            },},{id: "projects-hexapod-robotic-model-gaits-tripod-ripple-amp-wave",
          title: 'Hexapod Robotic Model | Gaits (Tripod, Ripple &amp;amp; Wave)',
          description: "Intermediate Hexapod Robotic Model stage focused on tripod, ripple, and wave gait experiments.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/robotics-hexapod-gaits/";
            },},{id: "projects-hexapod-robotic-model-joystick-control-natural-motions",
          title: 'Hexapod Robotic Model | Joystick control - Natural motions',
          description: "Latest iteration of the Hexapod Robotic Model with joystick control and natural motion primitives.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/robotics-hexapod-natural-motions/";
            },},{id: "projects-mecanum-robotic-model-omni-directional-control",
          title: 'Mecanum Robotic Model | Omni-directional control',
          description: "Mecanum robotic model for omni-directional motion with PS2 joystick control and ultrasonic sensing.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/robotics-mecanum-omni/";
            },},{id: "projects-hexapod-robotic-model-servo-offset-calibration-amp-first-steps",
          title: 'Hexapod Robotic Model | Servo offset calibration &amp;amp; first steps',
          description: "Early Hexapod Robotic Model stage for servo offset tuning and first walking steps.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/robotics-single-leg-calibration/";
            },},{id: "projects-theo-jansen-39-s-robot-model",
          title: 'Theo Jansen&amp;#39;s Robot Model',
          description: "Theo Jansen-inspired walking mechanism prototype driven by continuous-rotation servos.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/robotics-strandbeest-walker/";
            },},{id: "projects-two-wheel-obstacle-avoidance",
          title: 'Two-Wheel Obstacle Avoidance',
          description: "Braitenberg-inspired controller using ultrasonic and light sensing.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/robotics-two-wheel-obstacle-avoidance/";
            },},{id: "projects-trex-data-to-movement",
          title: 'TRex Data to Movement',
          description: "Converting larval tracking data into Movement datasets, with trajectory quality control, filtering, and reports. UCL Summer School, 2026.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/trex-to-movement/";
            },},{id: "projects-hemispheric-wilson-cowan-model",
          title: 'Hemispheric Wilson-Cowan Model',
          description: "Modeling resting-state functional connectivity with asymmetric intra- and inter-hemispheric coupling.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/wilson-cowan-hemispheric/";
            },},{
        id: 'social-cv',
        title: 'CV',
        section: 'Socials',
        handler: () => {
          window.open("/%7B%22value%22=%3E%22/assets/pdf/Pluss_Ramiro_CV.pdf%22,%20%22logo%22=%3E%22ai%20ai-cv-square%22%7D", "_blank");
        },
      },{
        id: 'social-email',
        title: 'email',
        section: 'Socials',
        handler: () => {
          window.open("mailto:%72%70%6C%75%73%73@%69%74%62%61.%65%64%75.%61%72", "_blank");
        },
      },{
        id: 'social-scholar',
        title: 'Google Scholar',
        section: 'Socials',
        handler: () => {
          window.open("https://scholar.google.com/citations?user=vetLrfkAAAAJ", "_blank");
        },
      },{
        id: 'social-github',
        title: 'GitHub',
        section: 'Socials',
        handler: () => {
          window.open("https://github.com/plussramiro", "_blank");
        },
      },{
        id: 'social-linkedin',
        title: 'LinkedIn',
        section: 'Socials',
        handler: () => {
          window.open("https://www.linkedin.com/in/ramiropluss", "_blank");
        },
      },{
        id: 'social-orcid',
        title: 'ORCID',
        section: 'Socials',
        handler: () => {
          window.open("https://orcid.org/0009-0000-6502-0668", "_blank");
        },
      },{
        id: 'social-researchgate',
        title: 'ResearchGate',
        section: 'Socials',
        handler: () => {
          window.open("https://www.researchgate.net/profile/Ramiro-Pluess/", "_blank");
        },
      },{
        id: 'social-itba_thesis',
        title: 'Itba_thesis',
        section: 'Socials',
        handler: () => {
          window.open("https://investigacion.itba.edu.ar/tesis-en-curso/#:~:text=Modelos%20computacionales%20y%20rob%C3%B3ticos%20para%20la%20propiocepci%C3%B3n", "_blank");
        },
      },{
        id: 'social-conicet_profile',
        title: 'Conicet_profile',
        section: 'Socials',
        handler: () => {
          window.open("https://bicyt.conicet.gov.ar/fichas/p/ramiro-pluss", "_blank");
        },
      },{
      id: 'light-theme',
      title: 'Change theme to light',
      description: 'Change the theme of the site to Light',
      section: 'Theme',
      handler: () => {
        setThemeSetting("light");
      },
    },
    {
      id: 'dark-theme',
      title: 'Change theme to dark',
      description: 'Change the theme of the site to Dark',
      section: 'Theme',
      handler: () => {
        setThemeSetting("dark");
      },
    },
    {
      id: 'system-theme',
      title: 'Use system default theme',
      description: 'Change the theme of the site to System Default',
      section: 'Theme',
      handler: () => {
        setThemeSetting("system");
      },
    },];
