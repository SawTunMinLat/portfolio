export type GalleryImage = {
  src: string;
  alt: string;
  caption?: string;
};

export type ProjectItem = {
  id: string;
  year: string;
  periodLabel?: string;
  title: string;
  category: string;
  client?: string;
  reference?: string;
  summary: string;
  role: string;
  tags: string[];
  /** Path under /public (e.g. "/media/2026/filling-line.jpg"). Leave empty until photos are added. */
  image?: string;
  imageAlt?: string;
  /** Optional multi-photo gallery shown in the lightbox modal. */
  gallery?: GalleryImage[];
};

export type TimelineItem = {
  period: string;
  role: string;
  organization: string;
  location: string;
  summary: string;
  highlights: string[];
};

export type CertificationItem = {
  year?: string;
  title: string;
  issuer: string;
};

export type EducationItem = {
  period: string;
  qualification: string;
  institution: string;
  details: string;
};

export type SkillGroup = {
  category: string;
  items: string[];
};

const SUPER_TOMATO_MEDIA = "/media/2026-%20super%20tomato";
const SUSTENIR_MEDIA = "/media/2025-sustenir";
const ASTAR_HPL_MEDIA = "/media/2021%20Astar%20HPL%20line";
const FUJI_PALLETIZER_MEDIA = "/media/2016-%20Fuji%20Palletizing%20robot%20";

export const profile = {
  name: "Saw Tun Min Lat",
  headline: "Electrical & Industrial Automation Engineer",
  tagline: "26+ Years Hands-On Experience • Singapore",
  photo: "/media/tun%20passport%20photo.png",
  photoAlt: "Portrait of Saw Tun Min Lat",
  summary:
    "A curated proof-of-work archive covering over 26 years of electrical control design, PLC/HMI programming, robotic palletizing, marine controls, greenhouse automation, custom F&B vending machines, and on-site commissioning.",
  location: "Singapore",
  languages: ["English", "Myanmar"],
  email: "leominlat@gmail.com",
  linkedin: "https://www.linkedin.com/in/SawTunMinLat",
  linkedinLabel: "linkedin.com/in/SawTunMinLat",
  github: "",
};

export const stats = [
  { value: "26+", label: "Years Experience" },
  { value: "6+ PLCs", label: "Multi-Vendor Controls" },
  { value: "ABB & Fuji", label: "Robotics Certified" },
  { value: "SG & MM", label: "Field Engineering Base" },
];

export const timeline: TimelineItem[] = [
  {
    period: "04/2026 – Present",
    role: "Electrical and Control Engineer",
    organization: "Super Tomato Pte Ltd",
    location: "Singapore",
    summary:
      "Reporting directly to the Company Directors, owning electrical design, PLC programming, integration, and testing for automated F&B vending machines.",
    highlights: [
      "Electrical Design & Automation: Design electrical control circuits and develop custom PLC programming tailored for F&B vending machines.",
      "Component Selection & Sourcing: Source, evaluate, and select optimal electrical and automation components to ensure system reliability and cost-efficiency.",
      "System Integration: Integrate control systems with hardware components to streamline machine operation and safety.",
      "Testing & Troubleshooting: Conduct rigorous testing, debugging, and quality control on control panels and PLC logic prior to deployment.",
      "Technical Documentation: Create and maintain detailed electrical schematics and wiring diagrams.",
    ],
  },
  {
    period: "06/2025 – 04/2026",
    role: "Facility Manager",
    organization: "Sustenir Agriculture (Singapore) Pte Ltd",
    location: "Singapore",
    summary:
      "Greenhouse automation, climate control, and gutter moving system operations.",
    highlights: [
      "Manage and maintain farm automation systems; perform and supervise PLC programming, troubleshooting, and optimization.",
      "Plan and execute preventive maintenance to reduce downtime and maintain adequate stock of critical spare parts.",
      "Supervise and coordinate a team comprising Deputy Facility Manager, Maintenance Technicians, and IT Systems Engineer.",
    ],
  },
  {
    period: "01/2018 – 06/2025",
    role: "Automation Manager",
    organization: "Transicom Engineering Pte Ltd",
    location: "Singapore",
    summary:
      "Led all automation and control engineering operations across the company.",
    highlights: [
      "Look after all matters relating to automation controls across projects and equipment.",
      "Teach and assign engineering work to electrical engineers, electricians, and apprentices.",
      "Design electrical control systems and PLC programming for industrial equipment.",
      "Attend meetings with the sales team for new and existing customers on automation control solutions.",
    ],
  },
  {
    period: "02/2007 – 01/2018",
    role: "Electrical & Automation Engineer",
    organization: "Transicom Engineering Pte Ltd",
    location: "Singapore",
    summary:
      "Delivered integrated control systems and robotic palletizing for standard and customized packaging lines.",
    highlights: [
      "Integrated control systems in industrial automation for standard and customized packaging lines.",
      "Implemented robot palletizing using ABB Robot and Fuji Ace Robot for carboy and bag stacking.",
      "PLC programming and installation of packaging machines including Form Fill Seal, Auto Bagging, and inline bottle filling.",
    ],
  },
  {
    period: "03/2004 – 01/2007",
    role: "Service Engineer",
    organization: "Total Automation Ltd",
    location: "Singapore",
    summary:
      "Marine and shipboard automation, control wiring, switchboards, and power distribution servicing.",
    highlights: [
      "Control wiring, installation, and servicing of integrated alarm systems, marine engine and propulsion remote controls, switchboards, and electronic control circuits.",
      "Shipboard troubleshooting and servicing of automated PLC control systems and power generation/distribution.",
    ],
  },
  {
    period: "10/1997 – 12/2003",
    role: "Assistant Engineer",
    organization: "Gentic Co. Ltd",
    location: "Yangon, Myanmar",
    summary:
      "Low-tension electrical panel installation and air-conditioning systems.",
    highlights: [
      "Installation and fitting of L.T. panels and circuit breaker termination.",
      "Installation of split-type and centralized air-conditioning systems.",
    ],
  },
  {
    period: "08/1996 – 06/1997",
    role: "Electrician",
    organization: "Myanmar Brewery Limited (Tiger Beer Project)",
    location: "Yangon, Myanmar",
    summary:
      "M&E works supporting building automation and industrial power wiring.",
    highlights: [
      "Building automation, system control panel installation, cable laying, and termination.",
    ],
  },
];

export const certifications: CertificationItem[] = [
  {
    year: "2016",
    title:
      "Fuji Ace Palletizing Robot Installation, After-Sale Service & Maintenance",
    issuer: "Fuji Yusoki Kogyo Co., Ltd., Sanyo-Onoda, Yamaguchi, Japan",
  },
  {
    year: "2015",
    title: "ABB Robotic Programming and Basic Operation",
    issuer: "ABB Robotics, Singapore",
  },
  {
    year: "2007",
    title: "Certificate in Programmable Logic Control (PLC)",
    issuer: "ITE College (East), Singapore",
  },
  {
    title:
      "Certificate in Programmable Logic Control (PLC) — Siemens Intermediate",
    issuer: "Siemens Singapore",
  },
];

export const education: EducationItem[] = [
  {
    period: "1994 – 1996",
    qualification: "Diploma in AGTI Electrical (Power)",
    institution: "Government Technical Institute, Maubin, Myanmar",
    details:
      "Ministry of Science and Technology — Dept. of Technical, Agricultural and Vocational Education",
  },
];

/**
 * Proof-of-work archive grouped by year.
 */
export const projects: ProjectItem[] = [
  {
    id: "2026-supertomato-controls",
    year: "2026",
    periodLabel: "2026",
    title: "F&B Vending Machine — Control Panel & PLC Automation",
    category: "Electrical Design & PLC",
    client: "Super Tomato Pte Ltd, Singapore",
    summary:
      "Designed electrical control circuits, sourced components, built the full control cabinet, and programmed the Mitsubishi FX5UC PLC with expanded I/O, PID temperature control, and live panel QC testing.",
    role: "Electrical & Control Engineer",
    tags: [
      "Mitsubishi FX5UC",
      "Control Panel",
      "PID Control",
      "Schematics & QC",
    ],
    image: `${SUPER_TOMATO_MEDIA}/WhatsApp%20Image%202027-01-01%20at%209.20.22%20PM.jpeg`,
    imageAlt:
      "Mitsubishi FX5UC-32MT/DS-TS PLC rack with FX5 expansion I/O modules and MISUMI industrial Ethernet switch",
    gallery: [
      {
        src: `${SUPER_TOMATO_MEDIA}/WhatsApp%20Image%202027-01-01%20at%209.20.22%20PM.jpeg`,
        alt: "Mitsubishi FX5UC PLC and FX5 expansion I/O modules wired with MISUMI Ethernet switch",
        caption: "Mitsubishi FX5UC-32MT/DS-TS PLC & FX5 expansion I/O rack",
      },
      {
        src: `${SUPER_TOMATO_MEDIA}/WhatsApp%20Image%202027-01-01%20at%209.20.17%20PM.jpeg`,
        alt: "Electrical control cabinet assembly for automated F&B vending machine",
        caption: "Full control cabinet assembly, breakers, relays & PID controllers",
      },
      {
        src: `${SUPER_TOMATO_MEDIA}/WhatsApp%20Image%202026-10-26%20at%202.14.45%20PM.jpeg`,
        alt: "Electrical control cabinet assembly for the F&B vending machine",
        caption: "Control cabinet assembly",
      },
      {
        src: `${SUPER_TOMATO_MEDIA}/WhatsApp%20Image%202026-10-26%20at%202.14.45%20PM%20(5).jpeg`,
        alt: "Commissioned vending machine control panel with temperature controllers",
        caption: "Commissioned control panel",
      },
      {
        src: `${SUPER_TOMATO_MEDIA}/WhatsApp%20Image%202026-10-26%20at%202.14.45%20PM%20(1).jpeg`,
        alt: "Electrical components arranged in the vending machine control cabinet",
        caption: "Control cabinet component layout",
      },
      {
        src: `${SUPER_TOMATO_MEDIA}/WhatsApp%20Image%202026-10-26%20at%202.14.45%20PM%20(2).jpeg`,
        alt: "Vending machine control cabinet wiring and terminals",
        caption: "Cabinet wiring and terminals",
      },
      {
        src: `${SUPER_TOMATO_MEDIA}/WhatsApp%20Image%202026-10-26%20at%202.14.45%20PM%20(3).jpeg`,
        alt: "Electrical wiring detail inside the control panel",
        caption: "Control panel wiring detail",
      },
      {
        src: `${SUPER_TOMATO_MEDIA}/WhatsApp%20Image%202026-10-26%20at%202.14.45%20PM%20(4).jpeg`,
        alt: "Control panel and operator interface installed on the vending machine",
        caption: "Panel and operator interface",
      },
      {
        src: `${SUPER_TOMATO_MEDIA}/WhatsApp%20Image%202026-10-26%20at%202.14.45%20PM%20(6).jpeg`,
        alt: "Integrated control cabinet and machine interface",
        caption: "Integrated control cabinet",
      },
      {
        src: `${SUPER_TOMATO_MEDIA}/WhatsApp%20Image%202026-10-26%20at%202.14.45%20PM%20(7).jpeg`,
        alt: "Machine control panel and cabinet installation",
        caption: "Panel installation",
      },
      {
        src: `${SUPER_TOMATO_MEDIA}/WhatsApp%20Image%202026-10-26%20at%202.14.45%20PM%20(8).jpeg`,
        alt: "Control panel assembly integrated into the vending machine",
        caption: "Machine control panel assembly",
      },
      {
        src: `${SUPER_TOMATO_MEDIA}/WhatsApp%20Image%202026-10-26%20at%202.14.45%20PM%20(9).jpeg`,
        alt: "Electrical control cabinet installed in the vending machine",
        caption: "Installed control cabinet",
      },
      {
        src: `${SUPER_TOMATO_MEDIA}/WhatsApp%20Image%202026-10-26%20at%202.14.45%20PM%20(10).jpeg`,
        alt: "Machine panel and electrical cabinet during installation",
        caption: "Machine panel installation",
      },
    ],
  },
  {
    id: "2026-supertomato-integration",
    year: "2026",
    periodLabel: "2026",
    title: "F&B Vending Machine — Weighing & Hardware Integration",
    category: "System Integration",
    client: "Super Tomato Pte Ltd, Singapore",
    summary:
      "Integrated RS-485 load-cell transmitters, multi-axis mechanical dispensing assemblies, peristaltic batter pumps, and chilled ingredient chambers with end-to-end safety and functional testing.",
    role: "Electrical & Control Engineer",
    tags: [
      "LAUMAS TLB 485",
      "RS-485",
      "System Integration",
      "Commissioning",
    ],
    image: `${SUPER_TOMATO_MEDIA}/WhatsApp%20Image%202027-01-01%20at%209.20.17%20PM%20(1).jpeg`,
    imageAlt:
      "Automated F&B vending machine interior showing linear actuators, drag chains, and cooking gantry",
    gallery: [
      {
        src: `${SUPER_TOMATO_MEDIA}/WhatsApp%20Image%202027-01-01%20at%209.20.17%20PM%20(1).jpeg`,
        alt: "Automated F&B vending machine gantry and linear actuator assembly",
        caption: "Multi-axis dispensing gantry, linear actuators & drag chains",
      },
      {
        src: `${SUPER_TOMATO_MEDIA}/WhatsApp%20Image%202026-10-26%20at%202.14.46%20PM%20(3).jpeg`,
        alt: "Cold chamber with batter hoppers, topping dispensers, and peristaltic pumps",
        caption: "Chilled ingredient chamber & peristaltic pump dispensing bay",
      },
      {
        src: `${SUPER_TOMATO_MEDIA}/WhatsApp%20Image%202027-01-01%20at%209.20.23%20PM.jpeg`,
        alt: "Three LAUMAS TLB 485 RS-485 digital weight transmitters mounted inside cabinet",
        caption: "3× LAUMAS TLB 485 RS-485 load-cell weight transmitters",
      },
      {
        src: `${SUPER_TOMATO_MEDIA}/WhatsApp%20Image%202026-10-26%20at%202.14.44%20PM.jpeg`,
        alt: "Close-up of weighing and dispensing hardware inside the vending machine",
        caption: "Weighing and dispensing hardware",
      },
      {
        src: `${SUPER_TOMATO_MEDIA}/WhatsApp%20Image%202026-10-26%20at%202.14.44%20PM%20(1).jpeg`,
        alt: "Wiring and weighing hardware integrated into the dispensing assembly",
        caption: "Integrated weighing assembly",
      },
      {
        src: `${SUPER_TOMATO_MEDIA}/WhatsApp%20Image%202026-10-26%20at%202.14.44%20PM%20(2).jpeg`,
        alt: "Close-up of the vending machine weighing and dispensing assembly",
        caption: "Dispensing assembly detail",
      },
      {
        src: `${SUPER_TOMATO_MEDIA}/WhatsApp%20Image%202026-10-26%20at%202.14.44%20PM%20(3).jpeg`,
        alt: "Electrical connection detail on the dispensing hardware",
        caption: "Hardware connection detail",
      },
      {
        src: `${SUPER_TOMATO_MEDIA}/WhatsApp%20Image%202026-10-26%20at%202.14.46%20PM.jpeg`,
        alt: "Interior of the automated F&B vending machine",
        caption: "Vending machine interior",
      },
      {
        src: `${SUPER_TOMATO_MEDIA}/WhatsApp%20Image%202026-10-26%20at%202.14.46%20PM%20(1).jpeg`,
        alt: "Automated food dispensing equipment inside the vending machine",
        caption: "Food dispensing equipment",
      },
      {
        src: `${SUPER_TOMATO_MEDIA}/WhatsApp%20Image%202026-10-26%20at%202.14.46%20PM%20(2).jpeg`,
        alt: "Ingredient and dispensing area inside the vending machine",
        caption: "Ingredient dispensing area",
      },
    ],
  },
  {
    id: "2025-greenhouse-automation",
    year: "2025",
    periodLabel: "2025",
    title: "Greenhouse Automation & Climate Control",
    category: "Facility Automation",
    client: "Sustenir Agriculture (Singapore) Pte Ltd",
    summary:
      "FGM gutter moving system with PRIVA climate and irrigation control. Collaborated closely on testing, commissioning with supplier programming, troubleshooting, and optimization.",
    role: "Facility Manager",
    tags: ["PRIVA", "FGM Gutter System", "PLC Commissioning"],
    image: `${SUSTENIR_MEDIA}/IAOP4785.JPG`,
    imageAlt:
      "Greenhouse facility automation equipment at Sustenir Agriculture",
    gallery: [
      {
        src: `${SUSTENIR_MEDIA}/IAOP4785.JPG`,
        alt: "Greenhouse facility automation equipment at Sustenir Agriculture",
        caption: "Greenhouse facility automation",
      },
      {
        src: `${SUSTENIR_MEDIA}/WhatsApp%20Image%202027-01-01%20at%209.56.03%20PM.jpeg`,
        alt: "PRIVA climate control panel and greenhouse automation controls",
        caption: "PRIVA climate control panel",
      },
      {
        src: `${SUSTENIR_MEDIA}/WhatsApp%20Image%202027-01-01%20at%209.56.03%20PM%20(1).jpeg`,
        alt: "Greenhouse automation control panel and field equipment",
        caption: "Greenhouse automation controls",
      },
      {
        src: `${SUSTENIR_MEDIA}/WhatsApp%20Image%202027-01-01%20at%209.56.03%20PM%20(2).jpeg`,
        alt: "Climate control switchboard and automation equipment",
        caption: "Climate control switchboard",
      },
      {
        src: `${SUSTENIR_MEDIA}/WhatsApp%20Image%202027-01-01%20at%209.56.03%20PM%20(3).jpeg`,
        alt: "FGM gutter moving system and greenhouse facilities",
        caption: "FGM gutter moving system",
      },
    ],
  },
  {
    id: "2021-astar-filling-line",
    year: "2021",
    periodLabel: "2020 – 2021",
    title: "Hyper Personal Filling Line (Powder & Liquid)",
    category: "PLC & HMI",
    client: "A*STAR Singapore (Cleantech 2)",
    reference: "Ref: 2020/4665",
    summary:
      "Managed automation delivery for a complete filling line powered by Siemens S7-1500 PLC, Unified HMI, and IPC using TIA Portal V16.",
    role: "Automation Project Manager",
    tags: ["Siemens S7-1500", "Unified HMI", "TIA Portal V16", "IPC"],
    gallery: [
      {
        src: `${ASTAR_HPL_MEDIA}/plc-hmi-liquid-filling.jpg`,
        alt: "Siemens HMI for the automated liquid filling line",
        caption: "Liquid filling line HMI",
      },
      {
        src: `${ASTAR_HPL_MEDIA}/machine-filling-gantry.jpg`,
        alt: "Automated filling line gantry and machinery",
        caption: "Filling line gantry",
      },
      {
        src: `${ASTAR_HPL_MEDIA}/control-panel-cabinet.jpg`,
        alt: "Electrical control panel cabinet for the filling line",
        caption: "Control panel cabinet",
      },
      {
        src: `${ASTAR_HPL_MEDIA}/hmi-tia-portal.jpg`,
        alt: "Siemens HMI workstation running TIA Portal",
        caption: "HMI and TIA Portal workstation",
      },
      {
        src: `${ASTAR_HPL_MEDIA}/power-meter-panel.jpg`,
        alt: "Electrical panel with power meter and protection devices",
        caption: "Power meter panel",
      },
      {
        src: `${ASTAR_HPL_MEDIA}/servo-drive-panel.jpg`,
        alt: "Servo drive cabinet with organized cable routing",
        caption: "Servo drive cabinet",
      },
    ],
  },
  {
    id: "2016-fuji-palletizer",
    year: "2016",
    periodLabel: "2016",
    title: "Fuji Palletizing Robot Installation",
    category: "Robotics",
    client: "Singapore",
    reference: "Ref: 2016/Jan22",
    summary:
      "Served as representative Fuji Palletizing Robot installation engineer in Singapore following factory certification at Fuji Yusoki Kogyo headquarters in Japan.",
    role: "Certified Installation Engineer",
    tags: ["Fuji Ace Robot", "Palletizing", "Commissioning"],
    gallery: [
      {
        src: `${FUJI_PALLETIZER_MEDIA}/IMG_1152.JPG`,
        alt: "Fuji Ace palletizing robot equipment at the factory",
        caption: "Fuji Ace palletizing robot",
      },
      {
        src: `${FUJI_PALLETIZER_MEDIA}/IMG_1157.JPG`,
        alt: "Fuji Ace palletizing robot equipment at the factory",
        caption: "Fuji Ace palletizing robot",
      },
      {
        src: `${FUJI_PALLETIZER_MEDIA}/IMG_0879.JPG`,
        alt: "Fuji Ace palletizing robot equipment at the factory",
        caption: "Fuji Ace palletizing robot",
      },
      {
        src: `${FUJI_PALLETIZER_MEDIA}/IMG_0945.JPG`,
        alt: "Fuji Ace palletizing robot equipment at the factory",
        caption: "Fuji Ace palletizing robot",
      },
      {
        src: `${FUJI_PALLETIZER_MEDIA}/IMG_0946.JPG`,
        alt: "Fuji Ace palletizing robot equipment at the factory",
        caption: "Fuji Ace palletizing robot",
      },
      {
        src: `${FUJI_PALLETIZER_MEDIA}/IMG_0953.JPG`,
        alt: "Fuji Ace palletizing robot equipment at the factory",
        caption: "Fuji Ace palletizing robot",
      },
    ],
  },
  {
    id: "2016-kemin-dry-powder",
    year: "2016",
    periodLabel: "2015 – 2016",
    title: "Dry Powder Line C — Batching & Palletizing",
    category: "Industrial Automation",
    client: "Kemin Industries Singapore",
    reference: "Ref: 2015/4410",
    summary:
      "Complete automated batching line covering mixing, batching, filling, bagging, and palletizing using Unitronics VisiLogic centralized control and Omron CJ series PLCs.",
    role: "Electrical Engineer",
    tags: ["Unitronics VisiLogic", "Omron CJ", "Batching & Palletizing"],
  },
  {
    id: "2015-qm-carboy-line",
    year: "2015",
    periodLabel: "2014 – 2015",
    title: "Automated Carboy Filling & Palletizing Line",
    category: "Robotics & Packaging",
    client: "Q&M Enterprise",
    reference: "Ref: 2014/434",
    summary:
      "End-to-end carboy washing, 4-head filling, capping, labelling, and robotic palletizing line using ABB Robot and Siemens S7-1200 PLC.",
    role: "Electrical Engineer",
    tags: ["Siemens S7-1200", "ABB Robot", "Filling & Labelling"],
  },
  {
    id: "2013-takasago-liquid-transfer",
    year: "2013",
    periodLabel: "2012 – 2013",
    title: "PG & DPG Liquid Transfer Line",
    category: "Process Automation",
    client: "Takasago Singapore",
    reference: "Ref: 2012/4145",
    summary:
      "Automated liquid transfer line engineered and controlled using Panasonic FP7 PLC.",
    role: "Electrical Engineer",
    tags: ["Panasonic FP7", "Liquid Transfer"],
  },
  {
    id: "2012-prpl-bottling-line",
    year: "2012",
    periodLabel: "2011 – 2012",
    title: "Automated Bottling Line",
    category: "Packaging Line",
    client: "Pacific Refreshment Pte Ltd (PRPL)",
    reference: "Ref: 2011/4065",
    summary:
      "PLC automation and control integration for an industrial bottling line using Panasonic PLC.",
    role: "Electrical Engineer",
    tags: ["Panasonic PLC", "Bottling Line"],
  },
];

export const skills: SkillGroup[] = [
  {
    category: "Siemens & Allen-Bradley",
    items: [
      "Siemens: S7-1500, S7-1200, S7-200",
      "TIA Portal V13–V16, STEP 7 Micro/WIN SMART, WinCC",
      "Allen-Bradley: ControlLogix, CompactLogix, Micro800",
      "Studio 5000, CCW, FactoryTalk View Studio, LBSM",
    ],
  },
  {
    category: "Mitsubishi, Panasonic & Omron",
    items: [
      "Mitsubishi: FXCPU / FX5UC (GX Works 3, GX Developer)",
      "Panasonic: FP7, FPSigma, FP0 (FPWIN Pro, GTWIN)",
      "Omron: CJ1, CP1M (CX-One, CX-Programmer, CX-Designer, Syswin)",
      "Codesys / Festo CXMR-C2 (FCT, Designer Studio)",
    ],
  },
  {
    category: "Robotics, Motion & Networks",
    items: [
      "ABB & Fuji Ace Palletizing Robots",
      "Servo Drives, VFDs & Linear Actuators",
      "PROFINET, Modbus RTU/TCP, RS-485, MDB-RS232",
      "Load-Cell Weighing (LAUMAS), IO-Link, AS-i, OPC UA",
    ],
  },
  {
    category: "Electrical CAD & Diagnostics",
    items: [
      "E3.series 2014 (Zuken) & Protel Design Explorer",
      "Control Panel Design, Schematics & Wiring Diagrams",
      "Node-RED, ESP32 & Field Data Logging",
      "Microsoft Office & Microsoft Power BI",
    ],
  },
];
