import { Stack } from "expo-router";

const WelcomeLayout = () => {
  return (
    <Stack
      screenOptions={{
        headerShown: false,
        animation: "slide_from_right",
      }}
    />
  );
};

export default WelcomeLayout;
