import InputField from "@/components/InputField";
import { router } from "expo-router";
import { signInWithEmailAndPassword } from "firebase/auth";
import React from "react";
import { Alert, Text, TouchableOpacity, View } from "react-native";
import tw from "twrnc";
import { auth } from "../../firebaseConfig";

const SignIn = () => {
  const [form, setForm] = React.useState({
    email: "",
    password: "",
  });

  const [showPassword, setShowPassword] = React.useState(false);
  const [loading, setLoading] = React.useState(false);

  const togglePassword = () => {
    setShowPassword((prev) => !prev);
  };

  const resetForm = () => {
    setForm({
      email: "",
      password: "",
    });
  };

  const handleLogin = async () => {
    const { email, password } = form;

    if (!email || !password) {
      Alert.alert("Error", "Please fill all fields");
      return;
    }

    try {
      setLoading(true);

      const userCredential = await signInWithEmailAndPassword(
        auth,
        email.trim(),
        password,
      );

      Alert.alert("Success", "Logged in successfully!");

      // console.log("User:", userCredential.user);
      // navigate to the app root (tabs) route
      // @ts-ignore
      router.push("/(tabs)/");
      resetForm();
    } catch (error: any) {
      console.log("Login Error:", error);
      Alert.alert("Login Failed", error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <View>
      {/* Email */}
      <View style={tw`mt-8`}>
        <Text style={tw`text-lg font-semibold mb-2`}>Email</Text>

        <InputField
          label="Email"
          value={form.email}
          onChange={(value) => setForm({ ...form, email: value })}
        />
      </View>

      {/* Password */}
      <View style={tw`mt-5`}>
        <Text style={tw`text-lg font-semibold mb-2`}>Password</Text>

        <InputField
          label="Password"
          value={form.password}
          secureTextEntry={!showPassword}
          onChange={(value) => setForm({ ...form, password: value })}
        />

        <TouchableOpacity onPress={togglePassword} style={tw`mt-2`}>
          <Text style={tw`text-sm text-gray-600`}>
            {showPassword ? "Hide Password" : "Show Password"}
          </Text>
        </TouchableOpacity>
      </View>

      {/* Login Button */}
      <TouchableOpacity
        onPress={handleLogin}
        disabled={loading}
        style={tw`bg-blue-600 py-4 rounded-lg mt-8 ${
          loading ? "opacity-50" : ""
        }`}
      >
        <Text style={tw`text-white text-center text-lg font-semibold`}>
          {loading ? "Logging in..." : "Login"}
        </Text>
      </TouchableOpacity>
    </View>
  );
};

export default SignIn;
