// src/components/PlayerCard.tsx
import React from "react";
import { View, Text, StyleSheet, TouchableOpacity, Image } from "react-native";
import { User } from "../types/models";

interface PlayerCardProps {
  player: User;
  onPress?: () => void;
}

export default function PlayerCard({ player, onPress }: PlayerCardProps) {
  return (
    <TouchableOpacity style={styles.card} onPress={onPress}>
      {player.photoURL ? (
        <Image source={{ uri: player.photoURL }} style={styles.avatar} />
      ) : (
        <View style={styles.avatarPlaceholder}>
          <Text style={styles.avatarText}>
            {player.displayName.charAt(0).toUpperCase()}
          </Text>
        </View>
      )}
      <View style={styles.info}>
        <Text style={styles.name}>{player.displayName}</Text>
        {player.location && (
          <Text style={styles.location}>
            📍 {player.location.city}, {player.location.state}
          </Text>
        )}
        {player.favoriteGames && player.favoriteGames.length > 0 && (
          <Text style={styles.games}>
            Favorite: {player.favoriteGames.slice(0, 2).join(", ")}
          </Text>
        )}
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: "row",
    backgroundColor: "#fff",
    borderRadius: 8,
    padding: 12,
    marginVertical: 4,
    marginHorizontal: 16,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  avatar: {
    width: 50,
    height: 50,
    borderRadius: 25,
    marginRight: 12,
  },
  avatarPlaceholder: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: "#6200ee",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 12,
  },
  avatarText: {
    color: "#fff",
    fontSize: 20,
    fontWeight: "bold",
  },
  info: {
    flex: 1,
    justifyContent: "center",
  },
  name: {
    fontSize: 16,
    fontWeight: "bold",
    marginBottom: 4,
  },
  location: {
    fontSize: 14,
    color: "#666",
    marginBottom: 2,
  },
  games: {
    fontSize: 12,
    color: "#999",
  },
});

