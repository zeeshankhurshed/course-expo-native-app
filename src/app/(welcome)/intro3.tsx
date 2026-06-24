import OnboardingDots from "@/components/Onboardingdots";
import { router } from "expo-router";
import { Image, Text, TouchableOpacity, View } from "react-native";
import tw from "twrnc";

const Intro3 = () => {
  return (
    <View style={tw`flex-1 px-4 pt-16`}>
      {/* Skip */}
      <TouchableOpacity
        onPress={() => router.replace("/(welcome)/welcome")}
        style={tw`absolute top-24 right-12`}
      >
        <Text style={tw`text-sm`}>Skip</Text>
      </TouchableOpacity>

      {/* Image */}
      <View style={tw`mt-24`}>
        <Image
          source={require("@/assets/images/intro-3.jpg")}
          style={tw`w-full h-72`}
        />
      </View>

      {/* Text */}
      <View style={tw`mt-4 items-center`}>
        <Text style={tw`text-3xl font-bold text-center`}>
          Earn Certificates
        </Text>

        <Text style={tw`mt-4 text-center text-gray-600 px-4`}>
          Complete courses and get verified certificates to showcase your skills
          and boost your career opportunities.
        </Text>
      </View>

      {/* Dots */}
      <OnboardingDots current={3} />

      {/* Buttons */}
      <View style={tw`mt-6 flex-row items-center justify-between`}>
        {/* Back */}
        <TouchableOpacity
          onPress={() => router.push("/intro2")}
          style={tw`border border-gray-300 py-3 rounded-lg w-[48%]`}
        >
          <Text style={tw`text-center text-lg`}>Back</Text>
        </TouchableOpacity>

        {/* Next / Finish */}
        <TouchableOpacity
          onPress={() => router.replace("/(welcome)/welcome")}
          style={tw`bg-blue-600 py-3 rounded-lg w-[48%]`}
        >
          <Text style={tw`text-white text-center text-lg`}>Get Started</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default Intro3;
