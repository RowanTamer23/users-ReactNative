import { View, Text, StyleSheet, Image } from "react-native";
import { useRoute } from "@react-navigation/native";

const DetailsScreen = () => {
  const route = useRoute();
  const { user } = route.params;

  return (
    <View style={styles.container}>
      <Image source={{ uri: user.image }} style={styles.avatar} />
      <Text style={styles.name}>
        {user.firstName} {user.lastName}
      </Text>

      <View style={styles.infoBox}>
        <Text style={styles.label}>
          Email: <Text style={styles.value}>{user.email}</Text>
        </Text>
        <Text style={styles.label}>
          Age: <Text style={styles.value}>{user.age}</Text>
        </Text>
        <Text style={styles.label}>
          Company: <Text style={styles.value}>{user.company.name}</Text>
        </Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: "center", padding: 20 },
  avatar: { width: 150, height: 150, borderRadius: 75, marginBottom: 20 },
  name: { fontSize: 26, fontWeight: "bold", marginBottom: 20 },
  infoBox: {
    width: "100%",
    padding: 20,
    backgroundColor: "#f9f9f9",
    borderRadius: 10,
  },
  label: { fontSize: 16, fontWeight: "600", marginBottom: 10 },
  value: { fontWeight: "400", color: "#555" },
});

export default DetailsScreen;
