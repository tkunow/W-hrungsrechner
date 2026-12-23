import { Link } from 'expo-router';
import { StyleSheet, Text, View, Pressable } from "react-native";
import { useState } from 'react';

type CurrentCurrency = "currency_1" | "currency_2";


export default function Home() {
    const [currency, setCurrency] = useState<string>("0");
    const [country_1, setCountry_1] = useState<string>("Deutschland")
    const [country_2, setCountry_2] = useState<string>("Taiwan")

    return (
        <View style={styles.container}>
            <View>
                <Link href="/country_select" asChild>
                    <View style={styles.country}>
                        <Text style={styles.countryText}>{country_1}</Text>
                        <Text style={styles.countryText}>
                            {currency}
                        </Text>
                    </View>
                </Link>
               <Link href="/country_select" asChild>
                    <View style={styles.country}>
                        <Text style={styles.countryText}>{country_2}</Text>
                        <Text style={styles.countryText}>
                            0
                        </Text>
                    </View>
               </Link>
            </View>
            <NumberLayout currency={currency} setCurrency={setCurrency}/>
        </View>
    );
}

// Number Button for number field
interface KeyButtonObj {
    value: string;
    on_press: () => void;
}
function KeyButton({value, on_press}: KeyButtonObj){
    return (
        <Pressable
            accessibilityRole="button"
            onPress={on_press}
            style={styles.keyButton}
        >
            <Text style={styles.keyButtonText}>{value}</Text>
        </Pressable>
    )
}

interface NumberLayoutObj {
    currency: string;
    setCurrency: (arg: string) => void;
}

// Field layout for number pad
function NumberLayout({currency, setCurrency}: NumberLayoutObj){
    const changeCurrency = (current_currency: string, num: number) => {
        var cur = Number(current_currency);
        if (cur == 0) {
            return num.toString();
        }
        else {
            return current_currency + num.toString();
        }
    }
    const sliceCurrency = () => {
        if (currency.length == 1) {
            setCurrency("0");
        }
        else {
            setCurrency(currency.slice(0, -1))
        }
    }

    return (
        <View style={styles.numberPad}>
            <View style={styles.numberRow}>
                <KeyButton value="C" on_press={() => setCurrency("0")}/>
                <KeyButton value="<-" on_press={() => sliceCurrency()}/>
                <KeyButton value="up" on_press={() => {}}/>
                <KeyButton value="/" on_press={() => {}}/>
            </View>
            <View style={styles.numberRow}>
                <KeyButton value="7" on_press={() => setCurrency(changeCurrency(currency, 7))}/>
                <KeyButton value="8" on_press={() => setCurrency(changeCurrency(currency, 8))}/>
                <KeyButton value="9" on_press={() => setCurrency(changeCurrency(currency, 9))}/>
                <KeyButton value="x" on_press={() => {}}/>
            </View>
            <View style={styles.numberRow}>
                <KeyButton value="4" on_press={() => setCurrency(changeCurrency(currency, 4))}/>
                <KeyButton value="5" on_press={() => setCurrency(changeCurrency(currency, 5))}/>
                <KeyButton value="6" on_press={() => setCurrency(changeCurrency(currency, 6))}/>
                <KeyButton value="-" on_press={() => {}}/>
            </View>
            <View style={styles.numberRow}>
                <KeyButton value="1" on_press={() => setCurrency(changeCurrency(currency, 1))}/>
                <KeyButton value="2" on_press={() => setCurrency(changeCurrency(currency, 2))}/>
                <KeyButton value="3" on_press={() => setCurrency(changeCurrency(currency, 3))}/>
                <KeyButton value="+" on_press={() => {}}/>
            </View>
            <View style={styles.numberRow}>
                <KeyButton value="%" on_press={() => {}}/>
                <KeyButton value="0" on_press={() => setCurrency(changeCurrency(currency, 0))}/>
                <KeyButton value="," on_press={() => {}}/>
                <KeyButton value="=" on_press={() => {}}/>
            </View>
        </View>
    )
}


const styles = StyleSheet.create({
    container: {
        marginTop: 25,
        padding: 10,
        flex: 1,
        flexDirection: "column",
        justifyContent: "space-between"
    },
    country: {
        flexDirection: "row",
        padding: 10,
        justifyContent: "space-between",
        borderRadius: 8,
        borderColor: "black",
        borderWidth: 2,
        margin: 5,
    },
    countryText: {
        fontSize: 30
    },
    numberPad: {
        gap: 8,
    },
    numberRow: {
        flexDirection: "row",
        gap: 8
    },
    keyButtonText: {
        fontSize: 20,
        textAlign: "center"
    },
    keyButton: {
        flex: 1,
        aspectRatio: 1,
        justifyContent: "center",
        alignContent: "center",
        borderRadius: 8,
        borderColor: "black",
        borderWidth: 2,
    }
});
