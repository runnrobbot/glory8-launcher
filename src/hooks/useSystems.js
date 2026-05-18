import { useState, useEffect } from "react";
import {
  collection,
  onSnapshot,
  addDoc,
  updateDoc,
  deleteDoc,
  doc,
  query,
  orderBy,
} from "firebase/firestore";
import { db } from "../lib/firebase";
import { seedDefaultSystems } from "../lib/seed";

export function useSystems() {
  const [systems, setSystems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    seedDefaultSystems();

    const q = query(collection(db, "systems"), orderBy("order", "asc"));
    const unsubscribe = onSnapshot(
      q,
      (snapshot) => {
        const data = snapshot.docs.map((d) => ({ id: d.id, ...d.data() }));
        setSystems(data);
        setLoading(false);
      },
      (err) => {
        console.error(err);
        setError(err.message);
        setLoading(false);
      }
    );
    return () => unsubscribe();
  }, []);

  const addSystem = async (systemData) => {
    const maxOrder = systems.reduce((max, s) => Math.max(max, s.order || 0), 0);
    await addDoc(collection(db, "systems"), {
      ...systemData,
      order: maxOrder + 1,
      status: "online",
      maintenance: false,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    });
  };

  const updateSystem = async (id, updates) => {
    await updateDoc(doc(db, "systems", id), {
      ...updates,
      updatedAt: new Date().toISOString(),
    });
  };

  const deleteSystem = async (id) => {
    await deleteDoc(doc(db, "systems", id));
  };

  const toggleMaintenance = async (id, current) => {
    await updateDoc(doc(db, "systems", id), {
      maintenance: !current,
      updatedAt: new Date().toISOString(),
    });
  };

  return { systems, loading, error, addSystem, updateSystem, deleteSystem, toggleMaintenance };
}
