export type Certification = {
  id: string;
  title: string;
  issuer: string;
  dateEarned: string;
  credentialId?: string;
  verifyUrl?: string;
};

export const certifications: Certification[] = [
  {
    id: "star-performer-project-management",
    title: "Star Performer: Project Management Associate Internship",
    issuer: "Excelerate · Saint Louis University",
    dateEarned: "Jun 2026",
  },
  {
    id: "machine-learning-python",
    title: "Machine Learning Using Python",
    issuer: "Cisco Networking Academy",
    dateEarned: "Mar 2026",
    credentialId: "10007564",
  },
  {
    id: "aws-security-fundamentals",
    title: "AWS Security Fundamentals",
    issuer: "AWS Training & Certification",
    dateEarned: "Mar 2026",
  },
  {
    id: "star-performer-flutter",
    title: "Star Performer: Mobile App Development with Flutter",
    issuer: "Excelerate · Saint Louis University",
    dateEarned: "Feb 2026",
  },
  {
    id: "deloitte-data-analytics",
    title: "Data Analytics Job Simulation",
    issuer: "Deloitte via Forage",
    dateEarned: "May 2025",
    credentialId: "2uJrYBG8azdyMhRah",
  },
  {
    id: "cisco-network-addressing",
    title: "Network Addressing and Basic Troubleshooting",
    issuer: "Cisco Networking Academy",
    dateEarned: "Apr 2025",
  },
  {
    id: "cisco-network-support-security",
    title: "Network Support and Security",
    issuer: "Cisco Networking Academy",
    dateEarned: "Apr 2025",
  },
  {
    id: "british-airways-data-science",
    title: "Data Science Job Simulation",
    issuer: "British Airways via Forage",
    dateEarned: "Mar 2025",
    credentialId: "iHSefu36sxHCFAssx",
  },
  {
    id: "cisco-data-analytics-essentials",
    title: "Data Analytics Essentials",
    issuer: "Cisco Networking Academy",
    dateEarned: "Mar 2025",
  },
  {
    id: "cisco-computer-hardware",
    title: "Computer Hardware Basics",
    issuer: "Cisco Networking Academy",
    dateEarned: "Jul 2023",
  },
];
