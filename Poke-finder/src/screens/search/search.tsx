import { Pokerender } from "@/src/components/pokerender/pokerender"
import axios from "axios"
import { useState } from "react"
import { FlatList, Text, TextInput, TouchableOpacity, View } from "react-native"
import { styles } from "./styles"

export const Search_src = () => {
    const [respApi, setrespApi] = useState([])
    const [name, setName] = useState("")

    const apiCall = async () => {
        await axios.get(`https://pokeapi.co/api/v2/pokemon/${name}`)
            .then(response => {
                setrespApi(response.data)
                console.log(response.data)
            })

            .catch(error => {
                console.log("Nenhum Pokémon encontrado")
                setrespApi("")
            })
    }

    return (
        <View style={styles.container}>
            <View style={styles.searchcontainer}>
                <TextInput placeholder="Digite o nome do Pokémon" value={name} onChangeText={setName} style={styles.styleInput} />
                <TouchableOpacity onPress={apiCall} style={styles.stylebutton}>
                    <Text>Pesquisar Pokemon</Text>
                </TouchableOpacity>
            </View>
            <Text style={styles.styleText}> Pokémons encontrados: </Text>
            <FlatList
                data={[respApi]}
                renderItem={({ item }) => {
                    return (<Pokerender item={item} />);
                }}
            />
        </View>
    )
}