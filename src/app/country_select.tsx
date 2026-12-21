import { Button, Text, StyleSheet} from 'react-native';
import { useState } from 'react';

export default function Home() {
    const [count, setCount] = useState(0);
    
    return (
        <>
            <Text>Count: {count}</Text>
        </>
    );
}

const styles = StyleSheet.create({
    logo: {
        fontWeight: 'bold',
    }
});
