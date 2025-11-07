// src/components/EventCard.tsx
import React from "react";
import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import { Event } from "../types/models";

interface EventCardProps {
  event: Event;
  onPress?: () => void;
}

export default function EventCard({ event, onPress }: EventCardProps) {
  return (
    <TouchableOpacity style={styles.card} onPress={onPress}>
      <Text style={styles.title}>{event.title}</Text>
      <Text style={styles.gameName}>{event.gameName}</Text>
      <Text style={styles.host}>Hosted by {event.hostName}</Text>
      <Text style={styles.date}>
        {event.date.toLocaleDateString()} at {event.date.toLocaleTimeString()}
      </Text>
      <Text style={styles.players}>
        {event.currentPlayers.length} / {event.maxPlayers} players
      </Text>
      <Text style={styles.location}>
        📍 {event.location.city}, {event.location.state}
      </Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#fff",
    borderRadius: 8,
    padding: 16,
    marginVertical: 8,
    marginHorizontal: 16,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  title: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 4,
  },
  gameName: {
    fontSize: 16,
    color: "#6200ee",
    marginBottom: 4,
  },
  host: {
    fontSize: 14,
    color: "#666",
    marginBottom: 4,
  },
  date: {
    fontSize: 14,
    color: "#666",
    marginBottom: 4,
  },
  players: {
    fontSize: 14,
    color: "#666",
    marginBottom: 4,
  },
  location: {
    fontSize: 14,
    color: "#666",
  },
});

