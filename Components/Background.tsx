import { LinearGradient } from "expo-linear-gradient";
import { StyleSheet } from "react-native";

export default function Background({ children }: any) {
  return (
    <LinearGradient
      colors={["#7fb0ff", "#bfd8ff"]}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
      style={styles.container}
    >
      {children}
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});