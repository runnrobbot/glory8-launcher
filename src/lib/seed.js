import { db } from "./firebase";
import { collection, doc, setDoc, getDocs } from "firebase/firestore";

export const DEFAULT_SYSTEMS = [
  {
    id: "glory8-monitoring",
    title: "Glory8 Monitoring",
    url: "http://72.61.209.205:8080/",
    description: "Real-time company monitoring dashboard for operational visibility.",
    icon: "Activity",
    status: "online",
    maintenance: false,
    order: 1,
    category: "Operations",
  },
  {
    id: "glory8-punishment",
    title: "Glory8 Punishment",
    url: "http://72.61.209.205:6060/",
    description: "Employee warning and disciplinary management system.",
    icon: "ShieldAlert",
    status: "online",
    maintenance: false,
    order: 2,
    category: "HR",
  },
  {
    id: "glory8-commission",
    title: "Glory8 Commission",
    url: "http://72.61.209.205:3000/",
    description: "Commission and sales incentive management platform.",
    icon: "Wallet",
    status: "online",
    maintenance: false,
    order: 3,
    category: "Finance",
  },
  {
    id: "glory8-task",
    title: "Glory8 Task Management",
    url: "http://72.61.209.205:7070/",
    description: "Internal operational task and workflow management system.",
    icon: "Briefcase",
    status: "online",
    maintenance: false,
    order: 4,
    category: "Operations",
  },
  {
    id: "glory8-print",
    title: "Glory8 Print",
    url: "http://72.61.209.205:8081/",
    description: "Internal company printing and document workflow system.",
    icon: "Printer",
    status: "online",
    maintenance: false,
    order: 5,
    category: "Operations",
  },
];

export async function seedDefaultSystems() {
  try {
    const snapshot = await getDocs(collection(db, "systems"));
    if (snapshot.empty) {
      for (const system of DEFAULT_SYSTEMS) {
        await setDoc(doc(db, "systems", system.id), {
          ...system,
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        });
      }
      console.log("Default systems seeded.");
    }
  } catch (err) {
    console.error("Seed error:", err);
  }
}
