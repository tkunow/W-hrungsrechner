import { Link, useLocalSearchParams } from 'expo-router';
import { StyleSheet, Text, View, Pressable } from "react-native";
import { useState, useEffect } from 'react';

interface CountryObj {
    country: string;
    code: string;
}

export default function Home() {
    const [money_1, setMoney_1] = useState<number>(0);
    const [country_1, setCountry_1] = useState<CountryObj>({country: "Deutschland", code: "eur"})
    const [country_2, setCountry_2] = useState<CountryObj>({country: "Taiwan", code: "twd"})
    const [rate, setRate] = useState<number>(0)

    const currency_format_1 = new Intl.NumberFormat("de-DE", {
        style: "currency",
        currency: country_1.code.toUpperCase()
    }).format(money_1);
    const currency_format_2 = new Intl.NumberFormat("de-DE", {
        style: "currency",
        currency: country_2.code.toUpperCase()
    }).format(money_1 * rate);

    var { target, country, code } = useLocalSearchParams();
    useEffect(() => {
        if (typeof country !== "string" || typeof code !== "string"){
            return;
        }
        if (target == "1") {
            setCountry_1({country: country, code: code});
            getRate(code, country_2.code);
        }
        else {
            setCountry_2({country: country, code: code});
            getRate(country_1.code, code);
        }
    },[target, country, code]);

    useEffect(() => {
        getRate(country_1.code, country_2.code);
    }, []);

    const getRate = async (base: string, quote: string) => {
        try {
            const response = await fetch(`https://api.frankfurter.dev/v2/rate/${base}/${quote}`);
            if (!response.ok) throw new Error(`${response.status}`);
            const result = await response.json();

            setRate(result["rate"])
        }
        catch(error) {
            console.error(error)
        }
    }

    return (
        <View style={styles.container}>
            <View>
                <Link href={{pathname: "/country_select", params: {target: 1}}} asChild>
                    <Pressable style={styles.country}>
                        <Text style={styles.countryText}>{country_1.country}</Text>
                        <Text style={styles.countryText}>
                            {currency_format_1}
                        </Text>
                    </Pressable>
                </Link>
               <Link href={{pathname: "/country_select", params: {target: 2}}} asChild>
                    <Pressable style={styles.country}>
                        <Text style={styles.countryText}>{country_2.country}</Text>
                        <Text style={styles.countryText}>
                            {currency_format_2}
                        </Text>
                    </Pressable>
               </Link>
            </View>
            <NumberLayout currency={money_1} setCurrency={setMoney_1}/>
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
    currency: number;
    setCurrency: (arg: number) => void;
}

// Field layout for number pad
function NumberLayout({currency, setCurrency}: NumberLayoutObj){
    const changeCurrency = (current_currency: number, num: number) => {
        var cur = Number(current_currency);
        if (cur == 0) {
            return num;
        }
        else {
            return Number(current_currency.toString() + num.toString());
        }
    }
    const sliceCurrency = () => {
        if (currency.toString().length == 1) {
            setCurrency(0);
        }
        else {
            setCurrency(Number(currency.toString().slice(0, -1)))
        }
    }

    return (
        <View style={styles.numberPad}>
            <View style={styles.numberRow}>
                <KeyButton value="C" on_press={() => setCurrency(0)}/>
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
        //flexDirection: "row",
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
