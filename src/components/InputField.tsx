import React from "react";
import {
    KeyboardAvoidingView,
    TextInput,
    TouchableWithoutFeedback,
    View,
} from "react-native";
import tw from "twrnc";

interface InputFieldProps {
  label: string;
  value: string;
  onChange: (value: string) => void;
  secureTextEntry?: boolean;
  labelStyle?: any;
  containerStyle?: any;
  inputStyle?: any;
  icon?: React.ReactNode;
}

const InputField = ({
  label,
  value,
  onChange,
  secureTextEntry = false,
  labelStyle,
  containerStyle,
  inputStyle,
  icon,
}: InputFieldProps) => {
  return (
    <KeyboardAvoidingView>
      <TouchableWithoutFeedback>
        <View style={[tw`my-1 w-full`, containerStyle]}>
          {/* <Text
            style={[tw`text-base font-bold mb-2 text-gray-700`, labelStyle]}
          >
            {label}
          </Text> */}

          <View
            style={tw`flex-row items-center border border-gray-300 rounded-xl px-4 py-1 bg-gray-50`}
          >
            {icon}

            <TextInput
              value={value}
              onChangeText={onChange}
              secureTextEntry={secureTextEntry}
              style={[tw`flex-1 text-base text-black py-2`, inputStyle]}
              placeholder={`Enter ${label}`}
              placeholderTextColor="#9CA3AF"
            />
          </View>
        </View>
      </TouchableWithoutFeedback>
    </KeyboardAvoidingView>
  );
};

export default InputField;
