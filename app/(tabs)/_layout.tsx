import { Tabs } from "expo-router";

export default function Layout() {
    return (
        <Tabs>
            <Tabs.Screen
                name="Home"
                options={{
                    title: "Home",
                    href: "/",
                }}
            />
            <Tabs.Screen
                name="Students"
                options={{
                    title: "Students",
                    href: "/Students",
                }}
            />
            
        </Tabs>
    );
}