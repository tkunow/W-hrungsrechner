import { Link } from 'expo-router';
import { StyleSheet, Text, View, Pressable } from "react-native";
import { useState } from 'react';

type CurrentCurrency = "currency_1" | "currency_2";


export default function Home() {
    return (
        <View style={styles.container}>
            <View>
                <View style={styles.country}>
                    <Link href="/country_select">
                        <Text style={styles.countryText}>Country_1</Text>
                    </Link>
                    <Text style={styles.countryText}>
                        0
                    </Text>
                </View>
                <View style={styles.country}>
                    <Link href="/country_select">
                        <Text style={styles.countryText}>Country_2</Text>
                    </Link>
                    <Text style={styles.countryText}>
                        0
                    </Text>
                </View>
            </View>
            <NumberLayout />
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

interface NumberButtonObj {
    value: string;
    setCurrency_1: (value: string) => void;
    setCurrency_2: (value: string) => void;
    currency_1:string;
    currency_2:string;
    selectedCurrency: CurrentCurrency;
}
function NumberButton({value, setCurrency_1, setCurrency_2, currency_1, currency_2, selectedCurrency}: NumberButtonObj){
    return(
        <Pressable onPress={() => {
               if (selectedCurrency === "currency_1"){
                   if (currency_1 === value)
                       setCurrency_1(value);
                   else
                       setCurrency_1(currency_1 + value);
               }
               else if (selectedCurrency === "currency_2"){
                   if (currency_2 === value)
                       setCurrency_2(value);
                   else
                       setCurrency_2(currency_1 + value);
               }

        }} >
            <Text>{value}</Text>
        </Pressable>
    )
}

// Field layout for number pad
function NumberLayout(){
    const [currency_1, setCurrency_1] = useState<string>("0");
    const [currency_2, setCurrency_2] = useState<string>("0");
    const [selectedCurrency] = useState<CurrentCurrency>("currency_1");

    return (
        <View style={styles.numberPad}>
            <View style={styles.numberRow}>
                <KeyButton value="C" on_press={() => {}}/>
                <KeyButton value="<-" on_press={() => {}}/>
                <KeyButton value="up" on_press={() => {}}/>
                <KeyButton value="/" on_press={() => {}}/>
            </View>
            <View style={styles.numberRow}>
                <KeyButton value="7" on_press={() => {}}/>
                <KeyButton value="8" on_press={() => {}}/>
                <KeyButton value="9" on_press={() => {}}/>
                <KeyButton value="x" on_press={() => {}}/>
            </View>
            <View style={styles.numberRow}>
                <KeyButton value="4" on_press={() => {}}/>
                <KeyButton value="5" on_press={() => {}}/>
                <KeyButton value="6" on_press={() => {}}/>
                <KeyButton value="-" on_press={() => {}}/>
            </View>
            <View style={styles.numberRow}>
                <KeyButton value="1" on_press={() => {}}/>
                <KeyButton value="2" on_press={() => {}}/>
                <KeyButton value="3" on_press={() => {}}/>
                <KeyButton value="+" on_press={() => {}}/>
            </View>
            <View style={styles.numberRow}>
                <KeyButton value="%" on_press={() => {}}/>
                <KeyButton value="0" on_press={() => {}}/>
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
