import InputField from "@/components/InputField";
import React from "react";
import { Text, TouchableOpacity, View } from "react-native";
import tw from "twrnc";

const SignIn = () => {
  const [form, setForm] = React.useState({
    email: "",
    password: "",
  });
  const [showPassword, setShowPassword] = React.useState(false);

  const togglePassword = () => {
    setShowPassword((prev) => !prev);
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
      <View style={tw`mt-5 relative`}>
        <Text style={tw`text-lg font-semibold mb-2`}>Password</Text>

        <InputField
          label="Password"
          value={form.password}
          secureTextEntry
          onChange={(value) => setForm({ ...form, password: value })}
        />

        <TouchableOpacity
          onPress={togglePassword}
          style={tw`mt-2 absolute right-4 top-12`}
        >
          <Text style={tw`text-sm text-gray-600`}>
            {showPassword ? "Hide" : "Show"}
          </Text>
        </TouchableOpacity>
      </View>

      {/* Login Button */}
      <TouchableOpacity style={tw`bg-blue-600 py-4 rounded-lg mt-8`}>
        <Text style={tw`text-white text-center text-lg font-semibold`}>
          Login
        </Text>
      </TouchableOpacity>
    </View>
  );
};

export default SignIn;
