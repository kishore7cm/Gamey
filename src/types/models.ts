// src/types/models.ts

export interface User {
  id: string;
  email: string;
  displayName: string;
  photoURL?: string;
  bio?: string;
  favoriteGames?: string[];
  location?: {
    city: string;
    state: string;
    coordinates?: {
      lat: number;
      lng: number;
    };
  };
  createdAt: Date;
  updatedAt: Date;
}

export interface Game {
  id: string;
  name: string;
  description: string;
  minPlayers: number;
  maxPlayers: number;
  playTime: number; // in minutes
  imageUrl?: string;
  bggId?: string; // BoardGameGeek ID
  categories?: string[];
}

export interface Event {
  id: string;
  hostId: string;
  hostName: string;
  gameId: string;
  gameName: string;
  title: string;
  description: string;
  date: Date;
  location: {
    address: string;
    city: string;
    state: string;
    coordinates?: {
      lat: number;
      lng: number;
    };
  };
  maxPlayers: number;
  currentPlayers: string[]; // User IDs
  status: "upcoming" | "in-progress" | "completed" | "cancelled";
  createdAt: Date;
  updatedAt: Date;
}

export interface Message {
  id: string;
  eventId?: string;
  senderId: string;
  senderName: string;
  content: string;
  timestamp: Date;
  type: "text" | "system";
}

export interface Chat {
  id: string;
  participants: string[]; // User IDs
  lastMessage?: Message;
  lastMessageAt?: Date;
  createdAt: Date;
}

