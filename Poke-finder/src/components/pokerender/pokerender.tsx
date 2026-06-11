import { Image, Text, View } from "react-native";
import { styles } from "./styles";

export const Pokerender = ({ item }) => {
    if (!item?.sprites) return (
        <View style={styles.container}>
            <Text style={styles.styleText}> Nenhum Pokémon encontrado </Text>
        </View>
    );

    else
        return (
            <View style={styles.container}>
                <Text style={styles.styleText}> {item?.name} </Text>
                <Image source={{ uri: item?.sprites?.front_default }} style={styles.styleImage} />
            </View>
        )
}