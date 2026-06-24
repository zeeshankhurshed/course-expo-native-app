import OnboardingDots from "@/components/Onboardingdots";
import { router } from "expo-router";
import { Image, Text, TouchableOpacity, View } from "react-native";
import tw from "twrnc";

const Intro2 = () => {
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
          source={require("@/assets/images/intro-2.png")}
          style={tw`w-full h-72 `}
        />
      </View>
      <View style={tw`mt-4 items-center`}>
        <Text style={tw`text-3xl font-bold text-center`}>
          Learn From Experts
        </Text>

        <Text style={tw`mt-4 text-center text-gray-600 px-4`}>
          Access high-quality courses taught by experienced instructors and gain
          practical skills for your career.
        </Text>
      </View>

      <OnboardingDots current={2} />

      <View style={tw`mt-4 flex-row items-center justify-between`}>
        <TouchableOpacity
          onPress={() => router.back()}
          style={tw`border border-gray-300 py-3 rounded-lg w-[48%]`}
        >
          <Text style={tw`text-center text-sm`}>Back</Text>
        </TouchableOpacity>

        <TouchableOpacity
          onPress={() => router.push("/intro3")}
          style={tw`bg-blue-600 py-3 rounded-lg w-[48%]`}
        >
          <Text style={tw`text-white text-center text-sm`}>Next</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default Intro2;
