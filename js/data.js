/*
  All site content lives here. Edit this file to add or change projects,
  models, experience and skills. No other file needs to change.
*/

const GITHUB = "https://github.com/NoumanAfzal54";

const SITE = {
  name: "Muhammad Nouman Afzal",
  short: "Nouman Afzal",
  role: "Software Developer · Computer Vision",
  location: "Rawalpindi, Pakistan",
  email: "noumanafzal05@gmail.com",
  github: GITHUB,
  linkedin: "https://www.linkedin.com/in/nouman-afzal-1206a9231",
  whatsapp: "923105622952", // country code + number, digits only
  huggingface: "", // e.g. "https://huggingface.co/your-username" — shows in Contact when set
  resume: "assets/Muhammad_Nouman_Afzal_Resume.pdf",
};

/* Featured work: shown large, in this order. */
const FEATURED = [
  {
    id: "dicom",
    title: "DICOM cardiac system",
    org: "Punjab Life Insurance",
    year: "2026",
    summary:
      "A Python DICOM system for cardiac-department workflows, built for rollout across hospitals in Punjab and running on a production server.",
    points: [
      "Handles cardiac imaging studies in the DICOM standard",
      "Deployed and maintained on a Linux server",
      "Designed for multi-hospital rollout",
    ],
    stack: ["Python", "DICOM", "Linux", "Server deployment"],
    links: [],
    note: "Internal system — code not public",
  },
  {
    id: "reports",
    title: "Individual Life reports on server",
    org: "Punjab Life Insurance",
    year: "2026",
    summary:
      "Deployed the reports of the Individual Life insurance system on a server. Partner organizations in Punjab, such as The Bank of Punjab and Faysal Bank, access them from there.",
    points: [
      "Reports for the Individual Life insurance system",
      "Used by partner organizations such as BOP and Faysal Bank",
      "Linux server setup and configuration",
    ],
    stack: ["Linux", "Server deployment", "Networking"],
    links: [],
    note: "Internal system",
  },
  {
    id: "pdf",
    title: "PDF compression service",
    org: "Punjab Life Insurance",
    year: "2026",
    summary:
      "A Python PDF compressor deployed on the server. Benchmarked against iLovePDF on the same files, it compressed faster.",
    points: [
      "Python compression pipeline",
      "Benchmarked against iLovePDF",
      "Deployed on the organization's server",
    ],
    stack: ["Python", "PDF processing", "Linux"],
    links: [],
    note: "Internal system",
  },
  {
    id: "ear",
    title: "Ear analysis pipeline",
    org: "Tech Masters Official",
    year: "2026",
    summary:
      "An end-to-end pipeline that finds the ear, segments it and detects piercing points, served through a FastAPI inference backend in production.",
    points: [
      "Custom-trained YOLO models for detection and instance segmentation",
      "Live point validation for piercing placement",
      "Annotation and augmentation workflow in Roboflow",
    ],
    stack: ["YOLO", "FastAPI", "OpenCV", "Roboflow"],
    links: [],
    note: "Client project — code private",
  },
  {
    id: "vision",
    title: "Vision Smart",
    org: "Final year project",
    year: "2026",
    summary:
      "Real-time smart surveillance with region-based scene analysis, people counting and keypoint detection on live video.",
    points: [
      "Custom YOLO models trained for the scene",
      "OpenCV frame processing at video rate",
      "FastAPI inference backend",
    ],
    stack: ["YOLO", "OpenCV", "FastAPI", "Roboflow"],
    links: [],
    note: "",
  },
  {
    id: "pneumonia",
    title: "MediVision pneumonia detector",
    org: "Personal project",
    year: "2025",
    summary:
      "Pneumonia detection from chest X-rays using EfficientNetB0, with Grad-CAM heatmaps that show which regions drove each prediction.",
    points: [
      "EfficientNetB0 classifier with transfer learning",
      "Grad-CAM for explainable output",
      "React front end over a FastAPI service",
    ],
    stack: ["EfficientNetB0", "Grad-CAM", "FastAPI", "React"],
    links: [{ label: "Code", href: `${GITHUB}/medivision-pneumonia-detector` }],
    note: "",
  },
  {
    id: "skin",
    title: "Skin lesion classification",
    org: "Personal project",
    year: "2025",
    summary:
      "Classifies dermoscopy images into lesion types with DenseNet201, trained on the HAM10000 and ISIC 2018 datasets and served through FastAPI.",
    points: [
      "DenseNet201 with transfer learning",
      "Trained on HAM10000 and ISIC 2018",
      "FastAPI service with a React client",
    ],
    stack: ["DenseNet201", "HAM10000", "ISIC 2018", "FastAPI"],
    links: [],
    note: "",
  },
];

/* Full project index. category: ai | backend | mobile | other */
const PROJECTS = [
  {
    title: "Chest X-ray SaaS",
    category: "ai",
    year: "2025",
    desc: "Chest X-ray classification with transfer learning, Grad-CAM and a FastAPI backend, built during my internship at COMSATS.",
    stack: ["FastAPI", "React", "YOLO", "DenseNet"],
    links: [],
  },
  {
    title: "Skin lesion classifier",
    category: "ai",
    year: "2025",
    desc: "Skin-lesion classification with DenseNet201 trained on HAM10000 and ISIC 2018, served over an API with a React client.",
    stack: ["DenseNet201", "HAM10000", "ISIC 2018"],
    links: [],
  },
  {
    title: "Depression detection system",
    category: "ai",
    year: "2025",
    desc: "Multimodal LSTM and BiLSTM model that fuses MFCC audio features with 20 evenly spaced video frames to classify depression indicators.",
    stack: ["LSTM", "BiLSTM", "MFCC", "Gradio"],
    deployed: true,
    links: [
      { label: "Code", href: `${GITHUB}/Depressiondetectionsystem` },
      // { label: "Live demo", href: "PASTE-DEPLOYED-URL-HERE" },
    ],
  },
  {
    title: "MediVision pneumonia detector",
    category: "ai",
    year: "2025",
    desc: "EfficientNetB0 pneumonia classifier for chest X-rays with Grad-CAM explanations.",
    stack: ["EfficientNetB0", "FastAPI", "React"],
    links: [{ label: "Code", href: `${GITHUB}/medivision-pneumonia-detector` }],
  },
  {
    title: "Compiler in Python",
    category: "backend",
    year: "2025",
    desc: "Educational compiler with lexer, parser, semantic analyzer, intermediate code generator and interpreter, plus a web GUI.",
    stack: ["Python", "Parsing", "Interpreters"],
    links: [{ label: "Code", href: `${GITHUB}/Compiler-in-python` }],
  },
  {
    title: "Task management system",
    category: "backend",
    year: "2026",
    desc: "Task management with organization, user, department and project workflows, built on Oracle APEX.",
    stack: ["Oracle APEX", "SQL"],
    links: [],
  },
  {
    title: "PDF compression",
    category: "backend",
    year: "2026",
    desc: "Python PDF compressor deployed on the server, benchmarked against iLovePDF and faster on the same files.",
    stack: ["Python", "PDF processing", "Linux"],
    deployed: true,
    links: [],
  },
  {
    title: "Individual Life reports on server",
    category: "backend",
    year: "2026",
    desc: "Deployed the Individual Life insurance system's reports on a server, accessed by partner organizations such as The Bank of Punjab and Faysal Bank.",
    stack: ["Linux", "Deployment"],
    deployed: true,
    links: [],
  },
  {
    title: "AWS and VPN validation",
    category: "backend",
    year: "2026",
    desc: "Set up EC2, Elastic IP and Lambda, and tested VPN servers under simulated traffic with iperf3 for throughput, latency and stability.",
    stack: ["AWS", "iperf3", "EC2", "Lambda"],
    links: [],
  },
  {
    title: "Pharmacy management system",
    category: "backend",
    year: "2024",
    desc: "Desktop app with login and signup, medicine inventory, billing and supplier records.",
    stack: ["Python", "Tkinter", "MySQL"],
    links: [{ label: "Code", href: `${GITHUB}/PharmacyManagementSystem` }],
  },
  {
    title: "Lyra music streaming",
    category: "mobile",
    year: "2025",
    desc: "Music streaming app with authentication and a responsive player interface.",
    stack: ["Flutter", "Firebase"],
    links: [],
  },
  {
    title: "Chatie",
    category: "mobile",
    year: "2025",
    desc: "Real-time chat app on Firebase.",
    stack: ["Flutter", "Firebase"],
    links: [],
  },
  {
    title: "WhatsApp UI",
    category: "mobile",
    year: "2025",
    desc: "Flutter recreation of a messaging layout with chat lists, status, calls and tab navigation.",
    stack: ["Flutter", "Dart"],
    links: [{ label: "Code", href: `${GITHUB}/whatsappui` }],
  },
  {
    title: "Recipe app",
    category: "mobile",
    year: "2025",
    desc: "Search and browse recipes by category from a live API, with ingredients, instructions and favorites.",
    stack: ["Flutter", "REST API"],
    links: [{ label: "Code", href: `${GITHUB}/recipeapp` }],
  },
  {
    title: "COVID global insights",
    category: "mobile",
    year: "2025",
    desc: "Live global COVID-19 figures for cases, recoveries and deaths from a public API.",
    stack: ["Flutter", "REST API"],
    links: [{ label: "Code", href: `${GITHUB}/CovidGlobalInsights` }],
  },
];

/*
  Trained models. Set `href` to the Hugging Face page to show a download link.
  Without one, the row offers "Ask for weights" by email instead.
*/
const MODELS = [
  {
    name: "Depression detector",
    task: "Multimodal: MFCC audio + video frames",
    arch: "LSTM · BiLSTM",
    data: "Audio-visual interview clips",
    framework: "TensorFlow",
    status: "Deployed",
    href: "",
  },
  {
    name: "Object detector",
    task: "Ear and person detection",
    arch: "YOLO",
    data: "Custom, labelled in Roboflow",
    framework: "Ultralytics",
    status: "In production",
    href: "",
  },
  {
    name: "Instance segmentation",
    task: "Ear masks for piercing placement",
    arch: "YOLO-seg",
    data: "Custom masks I annotated in Roboflow",
    framework: "Ultralytics",
    status: "In production",
    href: "",
  },
  {
    name: "Pneumonia classifier",
    task: "Chest X-ray classification",
    arch: "EfficientNetB0",
    data: "Chest X-ray images",
    framework: "TensorFlow",
    status: "",
    href: "",
  },
  {
    name: "Skin lesion classifier",
    task: "Dermoscopy lesion types",
    arch: "DenseNet201",
    data: "HAM10000 · ISIC 2018",
    framework: "TensorFlow",
    status: "",
    href: "",
  },
  {
    name: "Transfer-learning classifiers",
    task: "Medical image classification baselines",
    arch: "MobileNet · InceptionV3",
    data: "Medical imaging sets",
    framework: "TensorFlow",
    status: "",
    href: "",
  },
];

const EXPERIENCE = [
  {
    role: "Software Developer",
    org: "Punjab Life Insurance",
    place: "Lahore",
    period: "Jul 2026 — Present",
    points: [
      "Building a Python DICOM system for cardiac departments, deployed on a server for rollout across Punjab hospitals",
      "Building a task management system and PDF compression workflows",
      "Deploying reports and applications on Linux servers",
    ],
  },
  {
    role: "Computer Vision Developer",
    org: "Tech Masters Official",
    place: "Remote",
    period: "Feb 2026 — Jul 2026",
    points: [
      "Built the ear detection, segmentation and piercing detection pipeline on custom YOLO models",
      "Built the FastAPI inference backend and the annotation and augmentation workflow",
      "Shipped incremental production releases with a remote team",
    ],
  },
  {
    role: "Network & Cloud Infrastructure Engineer",
    org: "Valyrian Systems International",
    place: "On-site",
    period: "Feb 2026 — Apr 2026",
    points: [
      "Deployed and managed AWS EC2, Elastic IP, Cloud Bridge and Lambda",
      "Validated VPN servers under simulated traffic with iperf3, tracking throughput, latency and stability",
    ],
  },
  {
    role: "AI / CV Intern",
    org: "COMSATS University Islamabad, Wah",
    place: "Wah Cantt",
    period: "Aug 2025 — Sep 2025",
    points: [
      "Built and annotated datasets in Roboflow; built a FastAPI chest X-ray SaaS backend",
      "Trained YOLO and DenseNet models with transfer learning",
    ],
  },
  {
    role: "Flutter Developer Intern",
    org: "Virtual Technocrat Network",
    place: "Remote",
    period: "Feb 2025 — Mar 2025",
    points: ["Built a real-time chat app and a recipe app with Firebase and responsive UI"],
  },
];

const SKILLS = [
  {
    group: "Computer vision & ML",
    items: ["YOLO", "OpenCV", "PyTorch", "TensorFlow", "Detection", "Segmentation", "Keypoints", "Grad-CAM", "Roboflow"],
  },
  {
    group: "Backend & systems",
    items: ["Python", "FastAPI", "REST APIs", "DICOM", "SQL", "Linux deployment"],
  },
  {
    group: "Cloud & network",
    items: ["AWS EC2", "Lambda", "Elastic IP", "iperf3", "Network validation"],
  },
  {
    group: "Mobile",
    items: ["Flutter", "Dart", "Firebase", "State management"],
  },
  {
    group: "Languages & tools",
    items: ["Python", "Dart", "Java", "C++", "Git", "Android Studio"],
  },
];

const EDUCATION = [
  {
    degree: "BS Computer Science",
    school: "COMSATS University Islamabad, Wah Campus",
    period: "2022 — 2026",
    detail: "CGPA 3+",
  },
  {
    degree: "FSc Pre-Engineering",
    school: "Punjab Group of Colleges",
    period: "2019 — 2021",
    detail: "95.36%",
  },
];
