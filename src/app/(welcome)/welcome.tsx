import { useRouter } from "expo-router";
import React from "react";
import { Image, Text, TouchableOpacity, View } from "react-native";
import tw from "twrnc";
import SignIn from "../sign-in";

const Welcome = () => {
  const [showPassword, setShowPassword] = React.useState(false);
  const router = useRouter();

  const togglePassword = () => {
    setShowPassword((prev) => !prev);
  };

  return (
    <View style={tw`flex-1 px-6 pt-20 bg-white`}>
      {/* Heading */}
      <Text style={tw`text-3xl font-bold`}>Welcome Back 👋</Text>

      <Text style={tw`mt-2 text-gray-600`}>
        Login to continue your learning journey
      </Text>

      {/* SignIn Form */}
      <SignIn />

      <View style={tw`flex-row items-center mt-6`}>
        <View style={tw`flex-1 h-px bg-gray-300`} />

        <Text style={tw`mx-3 text-gray-500 text-xl`}>OR</Text>

        <View style={tw`flex-1 h-px bg-gray-300`} />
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

      <View style={tw`flex-row justify-center mt-16`}>
        <Text style={tw`text-gray-600`}>Don't have an account? </Text>
        <TouchableOpacity onPress={() => router.push("/sign-up")}>
          <Text style={tw`text-blue-600 font-semibold`}>Sign Up</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default Welcome;
