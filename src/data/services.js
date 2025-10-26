// src/data/services.js
import { Package, PieChart, Globe, Code, MessageSquare, Smartphone, Radio, Navigation, CreditCard } from 'lucide-react';

export const services = [
  {
    id: 1,
    title: "Custom Software Development",
    icon: Package,
    description: "Tailored software solutions designed to meet your specific business needs and objectives.",
    color: "from-blue-500 to-cyan-500"
  },
  {
    id: 2,
    title: "Customer Relationship Management (CRM)",
    icon: PieChart,
    description: "Powerful CRM systems to manage customer interactions and drive business growth.",
    color: "from-purple-500 to-pink-500"
  },
  {
    id: 3,
    title: "Web Application Development",
    icon: Globe,
    description: "Modern, scalable web applications built with cutting-edge technologies.",
    color: "from-green-500 to-teal-500"
  },
  {
    id: 4,
    title: "Developing Dynamic Website",
    icon: Code,
    description: "Dynamic, responsive websites that engage users and drive conversions.",
    color: "from-orange-500 to-red-500"
  },
  {
    id: 5,
    title: "SMS WhatsApp Integration & SMS Gateway (API)",
    icon: MessageSquare,
    description: "Seamless messaging integration for effective customer communication.",
    color: "from-indigo-500 to-purple-500"
  },
  {
    id: 6,
    title: "Mobile App Development",
    icon: Smartphone,
    description: "Native and cross-platform mobile applications for iOS and Android.",
    color: "from-pink-500 to-rose-500"
  },
  {
    id: 7,
    title: "RFID Attendance Solution",
    icon: Radio,
    description: "Advanced RFID-based attendance tracking systems for organizations.",
    color: "from-yellow-500 to-orange-500"
  },
  {
    id: 8,
    title: "GPS Tracking Support",
    icon: Navigation,
    description: "Real-time GPS tracking solutions for fleet and asset management.",
    color: "from-cyan-500 to-blue-500"
  },
  {
    id: 9,
    title: "Payment Gateway",
    icon: CreditCard,
    description: "Secure and reliable payment gateway integration for online transactions.",
    color: "from-emerald-500 to-green-500"
  }
];