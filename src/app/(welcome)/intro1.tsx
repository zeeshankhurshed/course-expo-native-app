import OnboardingDots from "@/components/Onboardingdots";
import { router } from "expo-router";
import { Image, Text, TouchableOpacity, View } from "react-native";
import tw from "twrnc";

const Intro1 = () => {
  return (
    <View style={tw`flex-1 px-4 pt-16`}>
      <TouchableOpacity
        onPress={() => router.push("/(welcome)/welcome")}
        style={tw`absolute top-24 right-12 `}
      >
        <Text style={tw`text-sm`}>Skip</Text>
      </TouchableOpacity>

      <View style={tw`mt-24`}>
        <Image
          source={require("@/assets/images/intro-1.png")}
          style={tw`w-full h-72 `}
        />
      </View>
      <View style={tw`mt-4 items-center`}>
        <Text style={tw`text-3xl font-bold text-center`}>Learn New Skills</Text>
        <Text style={tw`mt-4 text-center text-gray-600`}>
          Your journey to mastering tech skills starts here. Let's get started!
        </Text>
      </View>

      <OnboardingDots current={1} />

      <View style={tw`mt-4 items-center`}>
        <TouchableOpacity
          onPress={() => router.push("/intro2")}
          style={tw`bg-blue-600 py-3 rounded-lg w-full`}
        >
          <Text style={tw`text-white text-center text-lg leading-6`}>Next</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default Intro1;
