import { View } from "react-native";
import tw from "twrnc";

type Props = {
  current: number;
};

export default function OnboardingDots({ current }: Props) {
  return (
    <View style={tw`flex-row justify-center mt-8`}>
      {[1, 2, 3].map((item) => (
        <View
          key={item}
          style={tw.style(
            "w-3 h-3 rounded-full mx-1",
            current === item ? "bg-blue-600" : "bg-gray-300",
          )}
        />
      ))}
    </View>
  );
}
