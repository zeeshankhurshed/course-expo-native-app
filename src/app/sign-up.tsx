import InputField from "@/components/InputField";
import OAuth from "@/components/OAuth";
import { Link, router } from "expo-router";
import { createUserWithEmailAndPassword, updateProfile } from "firebase/auth";
import React from "react";
import {
  Alert,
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
import { auth } from "../../firebaseConfig";

const SignUp = () => {
  const [loading, setLoading] = React.useState(false);

  const [form, setForm] = React.useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const handleSignUp = async () => {
    const { name, email, password, confirmPassword } = form;

    if (!name || !email || !password || !confirmPassword) {
      Alert.alert("Error", "Please fill all fields");
      return;
    }

    if (password !== confirmPassword) {
      Alert.alert("Error", "Passwords do not match");
      return;
    }

    try {
      setLoading(true);

      // Create user
      const userCredential = await createUserWithEmailAndPassword(
        auth,
        email.trim(),
        password,
      );

      // Update display name
      await updateProfile(userCredential.user, {
        displayName: name.trim(),
      });

      Alert.alert("Success", "Account created successfully!");

      // Clear form
      setForm({
        name: "",
        email: "",
        password: "",
        confirmPassword: "",
      });

      // console.log("User:", userCredential.user);
      router.push("/(welcome)/welcome");
    } catch (error: any) {
      console.log("Sign Up Error:", error);

      Alert.alert("Sign Up Failed", error?.message || "Something went wrong.");
    } finally {
      setLoading(false);
    }
  };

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
              resizeMode="cover"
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
              onPress={handleSignUp}
              disabled={loading}
              style={tw`bg-blue-500 rounded-full py-3 mt-4 items-center ${
                loading ? "opacity-50" : ""
              }`}
            >
              <Text style={tw`text-white text-base font-bold`}>
                {loading ? "Creating Account..." : "Sign Up"}
              </Text>
            </TouchableOpacity>

            <OAuth />

            <Link href="/(welcome)/welcome" style={tw`text-center mt-4`}>
              <Text style={tw`text-sm`}>
                Already have an account?{" "}
                <Text style={tw`text-blue-500 underline`}>Sign In</Text>
              </Text>
            </Link>
          </View>
        </ScrollView>
      </TouchableWithoutFeedback>
    </KeyboardAwareScrollView>
  );
};

export default SignUp;
