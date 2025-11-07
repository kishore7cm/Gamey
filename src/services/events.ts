// src/services/events.ts
import {
  collection,
  addDoc,
  getDocs,
  getDoc,
  doc,
  updateDoc,
  deleteDoc,
  query,
  where,
  orderBy,
  Timestamp,
} from "firebase/firestore";
import { db } from "./firebaseConfig";
import { Event } from "../types/models";

const EVENTS_COLLECTION = "events";

export const createEvent = async (eventData: Omit<Event, "id" | "createdAt" | "updatedAt">) => {
  try {
    const docRef = await addDoc(collection(db, EVENTS_COLLECTION), {
      ...eventData,
      date: Timestamp.fromDate(eventData.date),
      createdAt: Timestamp.now(),
      updatedAt: Timestamp.now(),
    });
    return { id: docRef.id, error: null };
  } catch (error: any) {
    return { id: null, error: error.message };
  }
};

export const getEvent = async (eventId: string) => {
  try {
    const docSnap = await getDoc(doc(db, EVENTS_COLLECTION, eventId));
    if (docSnap.exists()) {
      const data = docSnap.data();
      return {
        event: {
          id: docSnap.id,
          ...data,
          date: data.date.toDate(),
          createdAt: data.createdAt.toDate(),
          updatedAt: data.updatedAt.toDate(),
        } as Event,
        error: null,
      };
    }
    return { event: null, error: "Event not found" };
  } catch (error: any) {
    return { event: null, error: error.message };
  }
};

export const getUpcomingEvents = async (limit: number = 20) => {
  try {
    const q = query(
      collection(db, EVENTS_COLLECTION),
      where("status", "==", "upcoming"),
      orderBy("date", "asc")
    );
    const querySnapshot = await getDocs(q);
    const events: Event[] = [];
    querySnapshot.forEach((doc) => {
      const data = doc.data();
      events.push({
        id: doc.id,
        ...data,
        date: data.date.toDate(),
        createdAt: data.createdAt.toDate(),
        updatedAt: data.updatedAt.toDate(),
      } as Event);
    });
    return { events, error: null };
  } catch (error: any) {
    return { events: [], error: error.message };
  }
};

export const joinEvent = async (eventId: string, userId: string) => {
  try {
    const eventRef = doc(db, EVENTS_COLLECTION, eventId);
    const eventSnap = await getDoc(eventRef);
    if (eventSnap.exists()) {
      const currentPlayers = eventSnap.data().currentPlayers || [];
      if (!currentPlayers.includes(userId)) {
        await updateDoc(eventRef, {
          currentPlayers: [...currentPlayers, userId],
          updatedAt: Timestamp.now(),
        });
      }
      return { error: null };
    }
    return { error: "Event not found" };
  } catch (error: any) {
    return { error: error.message };
  }
};

export const leaveEvent = async (eventId: string, userId: string) => {
  try {
    const eventRef = doc(db, EVENTS_COLLECTION, eventId);
    const eventSnap = await getDoc(eventRef);
    if (eventSnap.exists()) {
      const currentPlayers = eventSnap.data().currentPlayers || [];
      await updateDoc(eventRef, {
        currentPlayers: currentPlayers.filter((id: string) => id !== userId),
        updatedAt: Timestamp.now(),
      });
      return { error: null };
    }
    return { error: "Event not found" };
  } catch (error: any) {
    return { error: error.message };
  }
};

