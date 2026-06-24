import InputField from "@/components/InputField";
import OAuth from "@/components/OAuth";
import { Link } from "expo-router";
import React from "react";
import {
  Image,
  Keyboard,
  ScrollView,
  Text,
  TouchableOpacity,
  TouchableWithoutFeedback,
  View,
} from "react-native";
import { KeyboardAwareScrollView } from "react-native-keyboard-aware-scroll-view";
import tw from "twrnc";

const SignUp = () => {
  const [form, setForm] = React.useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  return (
    <KeyboardAwareScrollView
      enableOnAndroid
      extraScrollHeight={20}
      keyboardShouldPersistTaps="handled"
    >
      <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
        <ScrollView
          contentContainerStyle={tw`pb-20`}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          <View style={tw`mt-12`}>
            <Image
              source={require("@/assets/images/signup.jpg")}
              style={tw`w-full h-72`}
            />

            <Text style={tw`text-center text-2xl font-bold -mt-12`}>
              Create Account
            </Text>
          </View>

          <View style={tw`px-5 mt-6`}>
            <InputField
              label="Name"
              value={form.name}
              onChange={(value) => setForm({ ...form, name: value })}
            />

            <InputField
              label="Email"
              value={form.email}
              onChange={(value) => setForm({ ...form, email: value })}
            />

            <InputField
              label="Password"
              value={form.password}
              secureTextEntry
              onChange={(value) => setForm({ ...form, password: value })}
            />

            <InputField
              label="Confirm Password"
              value={form.confirmPassword}
              secureTextEntry
              onChange={(value) => setForm({ ...form, confirmPassword: value })}
            />

            <TouchableOpacity
              style={tw`bg-blue-500 rounded-full px-4 py-3 mt-2 flex-1 justify-center items-center`}
            >
              <Text style={tw`text-white text-base font-bold`}>Sign Up</Text>
            </TouchableOpacity>

            <OAuth />

            <Link
              href="/(welcome)/welcome"
              style={tw`text-lg text-center mt-2 `}
            >
              <Text style={tw`text-sm`}>Already have an account?</Text>{" "}
              <Text style={tw`text-blue-500 underline text-sm`}>Sign In</Text>
            </Link>
          </View>
        </ScrollView>
      </TouchableWithoutFeedback>
    </KeyboardAwareScrollView>
  );
};

export default SignUp;
