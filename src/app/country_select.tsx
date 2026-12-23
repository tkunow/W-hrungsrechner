import { TextInput, StyleSheet, FlatList, View, Text, Pressable} from 'react-native';
import { useState } from 'react'
import { useRouter, useLocalSearchParams } from 'expo-router'
import { currencies } from '../assets/currencies'

interface ItemObj {
    country: string;
    currencycode: string;
}
interface SelectedObj {
    country: string;
    currencycode: string;
}

function Item({ country, currencycode }: ItemObj) {
    const [selected, setSelected] = useState<SelectedObj>({country, currencycode});
    const router = useRouter();
    const { target } = useLocalSearchParams();

    return (
        <Pressable style={styles.item} onPress={() => router.dismissTo({pathname: "/", params: {target: target, country: selected.country, code: selected.currencycode}})}>
            <Text style={styles.text}>{selected.country}</Text>
            <Text style={styles.text}>{selected.currencycode}</Text>
        </Pressable>
    )
}

export default function Home() {
    const [search, setSearch] = useState<string>("");

    currencies.filter((word) => word.ländername)

    return (
        <View style={[{flex: 1}]}>
            <TextInput 
                onChangeText={setSearch} 
                value={search} 
                placeholder="Länder suche"
                style={[styles.text, styles.search]}
            />
            <FlatList 
                data={currencies.filter((item) => item.ländername.toLowerCase().includes(search.toLowerCase()))} 
                renderItem={({item}) => <Item country={item.ländername} currencycode={item.währungscode} />}
                keyExtractor={item => `${item.ländername}-${item.währungscode}`}
            />
        </View>
    );
}

const styles = StyleSheet.create({
    text: {
        fontSize: 20
    },
    search: {
        margin: 5,
        marginBottom: 15,
        marginTop: 15,
        textAlign: "center",
        borderRadius: 8,
        borderColor: "#888888",
        borderWidth: 2,
        backgroundColor: "#e8e8e8"
    },
    item: {
        flexDirection: "row",
        justifyContent: "space-between",
        margin: 5,
        padding: 5,
        borderRadius: 8,
        borderColor: "#888888",
        borderWidth: 2,
        backgroundColor: "#e8e8e8"
    }
});
