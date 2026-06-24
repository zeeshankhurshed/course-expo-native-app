import { Image, Text, TouchableOpacity, View } from "react-native";
import tw from "twrnc";

const OAuth = () => {
  return (
    <View>
      <View style={tw`flex flex-row justify-center items-center mt-2 gap-x-3`}>
        <View style={tw`flex-1 h-[1px] bg-gray-300`} />
        <Text style={tw`text-gray-500`}>Or</Text>
        <View style={tw`flex-1 h-[1px] bg-gray-300`} />
      </View>

      <TouchableOpacity style={tw`border border-gray-300 py-4 rounded-lg mt-4`}>
        <Image
          source={require("@/assets/images/google.webp")}
          style={tw`w-6 h-6 absolute left-14 top-4`}
        />
        <Text style={tw`text-center text-gray-700 font-semibold`}>
          Continue with Google
        </Text>
      </TouchableOpacity>
    </View>
  );
};

export default OAuth;
