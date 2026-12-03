export type ResearchInterest = {
  title: string;
  description: string;
  icon: string;
};

export type ResearchProject = {
  title: string;
  authors: string;
  abstract: string;
  status: "ongoing" | "completed" | "planned";
  methodology?: string;
  supervisor?: string;
  pdfUrl?: string; // New field for the PDF
};

export const interests: ResearchInterest[] = [
  {
    title: "Human-Computer Interaction (HCI)",
    description: "Exploring how users interact with interfaces, especially in real-time dashboards and healthcare IoT systems.",
    icon: "users"
  },
  {
    title: "Artificial Intelligence & ML",
    description: "Applying computer vision (like YOLO) and machine learning models to solve real-world problems.",
    icon: "brain"
  },
  {
    title: "IoT & Smart Systems",
    description: "Designing connected systems that bridge hardware sensors with cloud backends for safety and automation.",
    icon: "cpu"
  },
  {
    title: "Cybersecurity & Networking",
    description: "Securing IoT devices and studying network infrastructure, routing, and secure data transmission.",
    icon: "shield"
  }
];

export const researchProjects: ResearchProject[] = [
  {
    title: "Design and Implementation of an IoT-Enabled Elderly Safety Monitoring System with Wearable Fall Detection and Remote Health Monitoring",
    authors: "Rashedul Hasan Srabon, Sabbir Hossain",
    abstract: "An IoT-based safety system designed to help families monitor elderly relatives living alone. The system integrates wearable sensors for real-time heart rate and SpO₂ monitoring, fall detection, and alert pipelines, providing peace of mind and enabling faster response during emergencies.",
    status: "completed",
    pdfUrl: "/assets/research/elderSafe_research.pdf"
  }
];