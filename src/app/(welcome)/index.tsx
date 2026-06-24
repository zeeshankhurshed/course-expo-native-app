import FontAwesome from "@expo/vector-icons/FontAwesome";
import { router } from "expo-router";
import { useEffect } from "react";
import { Text, View } from "react-native";
import tw from "twrnc";

export default function SplashScreen() {
  useEffect(() => {
    const timer = setTimeout(() => {
      router.replace("/intro1");
    }, 3000);

    return () => clearTimeout(timer);
  }, []);

  return (
    <View style={tw`flex-1 items-center justify-center bg-blue-950`}>
      <View
        style={[
          tw`w-36 h-36 rounded-full items-center justify-center`,
          { backgroundColor: "#6C63FF" },
        ]}
      >
        <FontAwesome name="graduation-cap" size={48} color="white" />
      </View>

      <Text style={tw`mt-6 text-3xl font-bold text-white`}>
        Tech IT & Academy Pro
      </Text>

      <Text style={tw`mt-2 text-sm text-white`}>Let's Learn & Succeed</Text>
    </View>
  );
}
