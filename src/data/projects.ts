export type Project = {
  slug: string;
  name: string;
  tagline: string;
  images: string[];
  overview: string;
  problem: string;
  contribution: string;
  tech: string[];
  features: string[];
  github?: string;
  live?: string;
  status: "complete" | "in-progress" | "academic";
};

export const projects: Project[] = [
  {
    slug: "smart-iubat-bus",
    name: "Smart IUBAT Bus Tracking",
    tagline: "IoT + Computer Vision campus transportation",
    images: [
      "/assets/projects/bus_1.png",
      "/assets/projects/bus_2.png",
      "/assets/projects/bus_3.png",
      "/assets/projects/bus_4.png",
      "/assets/projects/bus_5.png",
      "/assets/projects/bus_6.png",
      "/assets/projects/bus_7.png"
    ],
    overview: "An IoT-based university transportation system for monitoring bus locations and passenger counts.",
    problem: "Students wait without knowing bus locations; the university lacks real-time passenger data.",
    contribution: "Designed the IoT architecture, integrated NEO-6M GPS, ESP32-CAM, SIM800L, YOLO-based passenger counting, and built the web dashboard.",
    tech: ["React", "Node.js", "Express.js", "MongoDB", "Python", "YOLO", "ESP32-CAM", "NEO-6M GPS", "SIM800L"],
    features: [
      "Real-time GPS tracking",
      "YOLO-based passenger counting",
      "Student & faculty dashboards",
      "Administrator dashboard",
      "Mobile internet with Wi-Fi fallback"
    ],
    github: "https://github.com/RHSrabon14/Smart-IUBAT-Bus-Tracking",
    status: "in-progress",
  },
  {
    slug: "eldersafe",
    name: "ElderSafe — IoT Elder Monitoring",
    tagline: "Healthcare & safety IoT",
    images: [
      "/assets/projects/eldersafe1.jpeg",
      "/assets/projects/eldersafe2.jpeg",
      "/assets/projects/eldersafe3.jpeg",
      "/assets/projects/eldersafe4.jpeg",
      "/assets/projects/eldersafe5.jpeg",
      "/assets/projects/eldersafe6.jpeg",
      "/assets/projects/eldersafe7.jpeg"
    ],
    overview: "IoT safety system monitoring elderly people living alone with health sensors, fall detection, and alerts.",
    problem: "Elderly individuals living alone are at risk of unnoticed falls and health emergencies.",
    contribution: "Integrated MAX30102, MPU6050, MC-38 sensors with a FastAPI backend and a live dashboard, and designed the alert pipeline.",
    tech: ["ESP32", "MAX30102", "MPU6050", "MC-38", "FastAPI", "React"],
    features: [
      "Heart rate & SpO₂ monitoring",
      "Fall detection",
      "Washroom duration alerts",
      "Relative notification system",
      "Live monitoring dashboard"
    ],
    status: "in-progress",
  },
  {
    slug: "enterprise-banking-wan",
    name: "Enterprise Banking WAN & Internet Edge Infrastructure",
    tagline: "Secure Multi-Site WAN · Cisco IOS / Packet Tracer",
    images: [
      "/assets/projects/banking_wan_1.jpeg",
      "/assets/projects/banking_wan_2.jpeg",
      "/assets/projects/banking_wan_3.png"
    ],
    overview:
      "An enterprise banking WAN connecting two branch networks (Bank-1 and Bank-2) through a redundant, security-hardened internet edge. The design combines VLAN segmentation, dynamic and static routing, Multi-ISP architecture, NAT/PAT, and GRE + IPsec VPN tunnels for secure inter-site communication.",
    problem:
      "Multi-branch banking networks require high availability, deterministic failover, and end-to-end secure tunnels across untrusted ISP links — while preserving per-VLAN isolation and correct NAT behavior.",
    contribution:
      "Designed and completed the full WAN topology: VLANs and Inter-VLAN routing, RIPv2, static/floating static routing, EIGRP, DHCP, port security, Multi-ISP connectivity, static/dynamic NAT, PAT, GRE tunnels, and IPsec-secured tunnels. Validated routing failover, WAN path selection, NAT/PAT translations, GRE/IPsec tunnel reachability, DHCP operation, and branch-to-branch communication.",
    tech: [
      "Cisco IOS",
      "Cisco Packet Tracer",
      "VLANs",
      "Inter-VLAN Routing",
      "RIPv2",
      "EIGRP",
      "Static / Floating Static Routing",
      "DHCP",
      "Port Security",
      "NAT / PAT",
      "GRE Tunnels",
      "IPsec VPN",
      "Multi-ISP"
    ],
    features: [
      "Multi-VLAN branch segmentation",
      "Inter-VLAN routing",
      "RIPv2 + EIGRP dynamic routing",
      "Static & floating static failover",
      "Multi-ISP WAN redundancy",
      "Static & dynamic NAT + PAT",
      "GRE + IPsec secure tunnels",
      "DHCP + Port Security on access ports",
      "Validated branch-to-branch reachability"
    ],
    status: "academic",
  },
  {
    slug: "enterprise-network-security",
    name: "Enterprise Network Security Architecture",
    tagline: "Firewall Policy Enforcement & Access Control · Cisco IOS",
    images: [
      "/assets/projects/net_sec_1.jpeg",
      "/assets/projects/net_sec_2.jpeg",
      "/assets/projects/net_sec_3.png"
    ],
    overview:
      "An enterprise security policy enforced entirely through Cisco IOS ACLs across Guest, IT, Examination, Registration, and server networks. Demonstrates granular role-based access control, NAT-aware public IP filtering, and protocol/port-level restrictions.",
    problem:
      "Enterprise networks must enforce differentiated access per department (Guest, IT, Exam, Registration, Servers) while correctly handling NAT-translated public addressing and preventing unauthorized access to Result, Monitoring, and Web/Server resources.",
    contribution:
      "Configured Standard, Extended, Named, and Numbered ACLs implementing granular access control. Built ACL-based firewall policies for private/public IP filtering, public NAT IP-based server access control, role-based access, HTTP/HTTPS restrictions, and internet traffic filtering. Validated behavior through systematic source/destination IP, protocol/port, and interface-based ACL tests in Cisco IOS and Packet Tracer.",
    tech: [
      "Cisco IOS",
      "Cisco Packet Tracer",
      "Standard ACLs",
      "Extended ACLs",
      "Named ACLs",
      "Numbered ACLs",
      "NAT-aware Filtering",
      "Firewall Policy"
    ],
    features: [
      "Standard / Extended ACLs",
      "Named / Numbered ACL variants",
      "Role-based departmental access",
      "Private/Public IP filtering",
      "NAT-aware public IP server access",
      "HTTP / HTTPS restriction policies",
      "Internet traffic filtering",
      "Interface-based ACL enforcement",
      "Systematic ACL validation via Cisco IOS / Packet Tracer"
    ],
    status: "academic",
  },
  {
    slug: "soho-hub-and-spoke",
    name: "SoHo Hub-and-Spoke Enterprise Network",
    tagline: "Dynamic Routing · Multi-VLAN · Cisco Packet Tracer",
    images: [
      "/assets/projects/soho_1.png",
      "/assets/projects/soho_2.png",
      "/assets/projects/soho_3.png"
    ],
    overview:
      "A SoHo hub-and-spoke enterprise design simulated in Cisco Packet Tracer: a Core L3 3560 switch as the hub, 6+ departmental 2911 routers as spokes, 10 departmental VLANs, and full inter-VLAN routing via Router-on-a-Stick 802.1Q trunking.",
    problem:
      "SoHo branch departments (Admin, HR, Sales, R&D, Finance, Guest, IT/Billing) need segmented VLAN traffic and deterministic cross-department routing with no direct router-to-router links, relying solely on the core hub.",
    contribution:
      "Designed and simulated the hub-and-spoke topology with a Core L3 3560 switch and six 2911 departmental routers. Configured VLAN 10–100 segmentation, Router-on-a-Stick (802.1Q) for inter-VLAN routing, `ip routing` on the 3560, `no switchport` on routed ports, and RIPv2 across the topology. Validated 100% cross-VLAN reachability via ping/traceroute through the core hub.",
    tech: [
      "Cisco Packet Tracer",
      "Cisco 3560 L3 Switch",
      "Cisco 2911 Routers",
      "VLANs (10–100)",
      "Router-on-a-Stick",
      "802.1Q Trunking",
      "RIPv2",
      "Inter-VLAN Routing"
    ],
    features: [
      "Core L3 3560 hub design",
      "Six+ departmental 2911 spokes",
      "10 VLAN segmentation (Admin, HR, Sales, R&D, Finance, Guest, IT/Billing, etc.)",
      "Router-on-a-Stick 802.1Q inter-VLAN routing",
      "RIPv2 dynamic routing",
      "Hub-mediated reachability with no direct router links",
      "100% cross-VLAN ping/traceroute validation"
    ],
    status: "academic",
  },
  {
    slug: "iubat-12th-floor-network",
    name: "IUBAT 12th Floor Campus Network Design",
    tagline: "Campus LAN · OSPF · IPsec VPN · Packet Tracer",
    images: [
      "/assets/projects/iubat12_1.png",
      "/assets/projects/iubat12_2.png",
      "/assets/projects/iubat12_3.png"
    ],
    overview:
      "A full simulation of IUBAT's 12th-floor network: three campus routers (Main/West/East), L3 access switches, VLAN-per-lab segmentation (Labs 1–9 plus a Control Room with server/printer), OSPF routing, IPsec VPN for remote developer access, and a layered security/wireless design.",
    problem:
      "The IUBAT 12th floor requires per-lab network isolation, centralized control-room access, remote developer connectivity secured by IPsec VPN, wired/wireless separation (employee vs guest SSIDs), and QoS prioritization for lab traffic.",
    contribution:
      "Designed and simulated the 3-router campus LAN with L3 access switches and VLAN-per-lab segmentation. Configured OSPF routing, IPsec VPN for inter-office and remote developer access, ACL/firewall security rules, VLAN isolation, RADIUS/802.1X authentication, QoS prioritization, and wireless AP placement with employee/guest SSIDs and 5 GHz channel planning.",
    tech: [
      "Cisco Packet Tracer",
      "Cisco IOS",
      "OSPF",
      "IPsec VPN",
      "VLAN Segmentation",
      "ACLs",
      "RADIUS / 802.1X",
      "QoS",
      "Wireless AP Planning"
    ],
    features: [
      "3-router campus LAN (Main / West / East)",
      "L3 access switches",
      "VLAN-per-lab (Labs 1–9 + Control Room)",
      "OSPF dynamic routing",
      "IPsec VPN for inter-office & remote developer access",
      "ACL / firewall rule enforcement",
      "VLAN isolation",
      "RADIUS / 802.1X authentication",
      "QoS prioritization",
      "Wireless AP placement with employee/guest SSIDs & 5 GHz channel planning"
    ],
    status: "academic",
  },
];