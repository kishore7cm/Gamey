// src/services/chat.ts
import {
  collection,
  addDoc,
  getDocs,
  query,
  where,
  orderBy,
  Timestamp,
  onSnapshot,
} from "firebase/firestore";
import { db } from "./firebaseConfig";
import { Message, Chat } from "../types/models";

const MESSAGES_COLLECTION = "messages";
const CHATS_COLLECTION = "chats";

export const sendMessage = async (
  chatId: string,
  senderId: string,
  senderName: string,
  content: string
) => {
  try {
    const messageData = {
      chatId,
      senderId,
      senderName,
      content,
      type: "text" as const,
      timestamp: Timestamp.now(),
    };
    const docRef = await addDoc(collection(db, MESSAGES_COLLECTION), messageData);
    return { id: docRef.id, error: null };
  } catch (error: any) {
    return { id: null, error: error.message };
  }
};

export const getMessages = async (chatId: string) => {
  try {
    const q = query(
      collection(db, MESSAGES_COLLECTION),
      where("chatId", "==", chatId),
      orderBy("timestamp", "asc")
    );
    const querySnapshot = await getDocs(q);
    const messages: Message[] = [];
    querySnapshot.forEach((doc) => {
      const data = doc.data();
      messages.push({
        id: doc.id,
        ...data,
        timestamp: data.timestamp.toDate(),
      } as Message);
    });
    return { messages, error: null };
  } catch (error: any) {
    return { messages: [], error: error.message };
  }
};

export const subscribeToMessages = (
  chatId: string,
  callback: (messages: Message[]) => void
) => {
  const q = query(
    collection(db, MESSAGES_COLLECTION),
    where("chatId", "==", chatId),
    orderBy("timestamp", "asc")
  );

  return onSnapshot(q, (querySnapshot) => {
    const messages: Message[] = [];
    querySnapshot.forEach((doc) => {
      const data = doc.data();
      messages.push({
        id: doc.id,
        ...data,
        timestamp: data.timestamp.toDate(),
      } as Message);
    });
    callback(messages);
  });
};

export const getUserChats = async (userId: string) => {
  try {
    const q = query(
      collection(db, CHATS_COLLECTION),
      where("participants", "array-contains", userId),
      orderBy("lastMessageAt", "desc")
    );
    const querySnapshot = await getDocs(q);
    const chats: Chat[] = [];
    querySnapshot.forEach((doc) => {
      const data = doc.data();
      chats.push({
        id: doc.id,
        ...data,
        createdAt: data.createdAt.toDate(),
        lastMessageAt: data.lastMessageAt?.toDate(),
      } as Chat);
    });
    return { chats, error: null };
  } catch (error: any) {
    return { chats: [], error: error.message };
  }
};

