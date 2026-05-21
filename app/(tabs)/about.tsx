import { StyleSheet, Text, View } from "react-native";

export default function AboutScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>
        Sobre o Projeto
      </Text>

      <View style={styles.card}>
        <Text style={styles.text}>
          Este aplicativo foi desenvolvido utilizando
          React Native com Expo.
        </Text>

        <Text style={styles.text}>
          O projeto possui:
        </Text>

        <Text style={styles.item}>
          • Lista de tarefas local com SQLite
        </Text>

        <Text style={styles.item}>
          • Lista de tarefas online com Firebase
        </Text>

        <Text style={styles.item}>
          • Alteração de tema utilizando Firestore
        </Text>

        <Text style={styles.item}>
          • Persistência de dados
        </Text>

        <Text style={styles.item}>
          • Interface personalizada
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F5F7FA",
    padding: 20,
  },

  title: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#1A1A2E",
    marginBottom: 20,
    marginTop: 10,
  },

  card: {
    backgroundColor: "#FFFFFF",
    borderRadius: 14,
    padding: 20,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.07,
    shadowRadius: 6,
    elevation: 3,
    borderLeftWidth: 4,
    borderLeftColor: "#4A90E2",
  },

  text: {
    fontSize: 16,
    color: "#333355",
    marginBottom: 12,
    lineHeight: 24,
  },

  item: {
    fontSize: 15,
    color: "#4A4A68",
    marginBottom: 8,
  },
});