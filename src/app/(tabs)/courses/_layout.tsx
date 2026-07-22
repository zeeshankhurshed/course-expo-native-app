import { Ionicons } from "@expo/vector-icons";
import { Tabs } from "expo-router";

const CoursesLayout = () => {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarPosition: "top",
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: "All",
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="home" color={color} size={size} />
          ),
        }}
      />

      <Tabs.Screen
        name="in-progress"
        options={{
          title: "In Progress",
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="book" color={color} size={size} />
          ),
        }}
      />

      <Tabs.Screen
        name="completed"
        options={{
          title: "Completed",
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="ribbon" color={color} size={size} />
          ),
        }}
      />
    </Tabs>
  );
};

export default CoursesLayout;
