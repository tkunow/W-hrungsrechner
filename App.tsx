import { StyleSheet, Text, View, Button } from "react-native";
import { Router, Route, Link } from "./react-router";
import { useState } from 'react';

type CurrentCurrency = "currency_1" | "currency_2";

const [currency_1, setCurrency_1] = useState<string>("0");
const [currency_2, setCurrency_2] = useState<string>("0");
const [selectedCurrency, setSelectedCurrency] = useState<CurrentCurrency>("currency_1");

const Home = () => <Text>Home</Text>;

const About = () => <Text>About</Text>;

const App = () => (
    <Router>
        <View style={styles.container}>
            <View style={styles.nav}>
                <View style={styles.country}>
                    <Link to="/">
                        <Text>Country_1</Text>
                    </Link>
                </View>
                <View style={styles.country}>
                    <Link to="/about">
                        <Text>Country_2</Text>
                    </Link>
                </View>
            </View>
            <NumberLayout />
            //<Route exact path="/" component={Home} />
            //<Route path="/about" component={About} />
        </View>
    </Router>
);

// Number Button for number field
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
           <Button title={value} onPress={() => {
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

           }} />
    )
}

// Field layout for number pad
function NumberLayout(){
    return (
        <View style={[{flexDirection: "column"}]}>
            <View style={[{flexDirection: "row"}]}>
                <Button title="C" />
                <Button title="<-" />
                <Button title="up" />
                <Button title="/" />
            </View>
            <View style={[{flexDirection: "row"}]}>
                <NumberButton value="7" currency_1={currency_1} currency_2={currency_2} setCurrency_1={setCurrency_1} setCurrency_2={setCurrency_2} selectedCurrency={selectedCurrency} />
                <NumberButton value="8" currency_1={currency_1} currency_2={currency_2} setCurrency_1={setCurrency_1} setCurrency_2={setCurrency_2} selectedCurrency={selectedCurrency} />
                <NumberButton value="9" currency_1={currency_1} currency_2={currency_2} setCurrency_1={setCurrency_1} setCurrency_2={setCurrency_2} selectedCurrency={selectedCurrency} />
                <Button title="x" />
            </View>
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        marginTop: 25,
        padding: 10,
    },
    nav: {
        flexDirection: "column",
        justifyContent: "space-around",
    },
    country: {
        flexDirection: "row",
    },
});

export default App;
