import { Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";

export default function MainScreen() {
  const user = {
    id: "Guest User",
    imageUrl: "https://i.pravatar.cc/150?img=12",
  };

  const handleProfile = () => {
    console.log("Manage Profile");
  };

  const handleSignOut = () => {
    console.log("Sign Out");
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Welcome</Text>
      </View>

      <View style={styles.profileCard}>
        <Image source={{ uri: user.imageUrl }} style={styles.avatar} />

        <View>
          <Text style={styles.name}>Hello {user.id}</Text>
          <Text style={styles.email}>guest@example.com</Text>
        </View>
      </View>

      <TouchableOpacity style={styles.linkButton} onPress={handleProfile}>
        <Text style={styles.linkButtonText}>Manage Profile</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={[styles.linkButton, { backgroundColor: "#666" }]}
        onPress={handleSignOut}
      >
        <Text style={styles.linkButtonText}>Sign Out</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    padding: 20,
    paddingTop: 60,
    gap: 16,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
  },
  profileCard: {
    flexDirection: "row",
    alignItems: "center",
    padding: 16,
    backgroundColor: "#f5f5f5",
    borderRadius: 12,
    gap: 12,
  },
  avatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
  },
  name: {
    fontSize: 18,
    fontWeight: "600",
  },
  email: {
    fontSize: 14,
    color: "#666",
  },
  linkButton: {
    backgroundColor: "#007AFF",
    padding: 16,
    borderRadius: 12,
    alignItems: "center",
  },
  linkButtonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
  },
});
