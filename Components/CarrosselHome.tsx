import { Dimensions, Image, StyleSheet, View } from "react-native";
import Carousel from "react-native-reanimated-carousel";

const width = Dimensions.get("window").width;

const images = [
  require("../assets/images/Brinquedos/escorregadorGigante1.jpeg"),
  require("../assets/images/Brinquedos/touroMecanico.jpeg"),
  require("../assets/images/Brinquedos/pulapulaMedio.jpeg"),
  require("../assets/images/Brinquedos/algodaoDoce.jpeg"),
  require("../assets/images/Brinquedos/roboTequileiro.jpg"),
];

export default function CarouselHome() {
  return (
    <View style={styles.container}>
      <Carousel
        loop
        autoPlay
        width={280}
        height={220}
        data={images}
        autoPlayInterval={3000}
        scrollAnimationDuration={1000}
        renderItem={({ item }) => (
          <Image
            source={item}
            style={styles.image}
            resizeMode="cover"
          />
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginTop: 20,
    marginBottom: 20,
    borderRadius:25,
    overflow: "hidden",
  },

  image: {
    width: 280,
    height: 220,
    borderRadius: 15,
  },
});