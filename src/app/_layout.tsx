import { Stack } from 'expo-router';


export default function Layout() {
    return (
        <Stack>
            <Stack.Screen name="index" options={{headerShown: false}}/>
            <Stack.Screen name="country_select" options={{
                title: "Land auswählen",
                headerBackButtonDisplayMode: "minimal"
            }} />
        </Stack>
    );
}
