import { Ionicons } from "@expo/vector-icons";
import { useLocalSearchParams, useRouter } from "expo-router";
import { useEffect, useRef } from "react";
import { Text, TouchableOpacity, View } from "react-native";
import ConfettiCannon from "react-native-confetti-cannon";
import { SafeAreaView } from "react-native-safe-area-context";
import tw from "twrnc";

const EnrollSuccessPage = () => {
  const router = useRouter();
  const { courseId, method } = useLocalSearchParams();
  const confettiRef = useRef<any>(null);

  // Fire confetti as soon as the page loads
  useEffect(() => {
    const timer = setTimeout(() => {
      confettiRef.current?.start();
    }, 300);
    return () => clearTimeout(timer);
  }, []);

  return (
    <SafeAreaView style={tw`flex-1 bg-white`}>
      {/* Confetti shower */}
      <ConfettiCannon
        ref={confettiRef}
        count={200}
        origin={{ x: -10, y: 0 }}
        autoStart={false}
        fadeOut
        fallSpeed={4000}
        colors={["#ff6b6b", "#ffd93d", "#6bcb77", "#4d96ff", "#ff6bb5"]}
      />

      <View style={tw`flex-1 px-6 justify-center items-center`}>
        {/* Big checkmark / celebration icon */}
        <View
          style={tw`w-24 h-24 rounded-full bg-green-100 items-center justify-center mb-6`}
        >
          <Ionicons name="checkmark-circle" size={64} color="#22c55e" />
        </View>

        <Text style={tw`text-3xl font-extrabold text-gray-800 text-center`}>
          🎉 Congratulations!
        </Text>
        <Text style={tw`text-lg text-gray-600 text-center mt-2`}>
          You have successfully enrolled in the course.
        </Text>

        {/* Optional: show course info */}
        {courseId && (
          <View style={tw`mt-6 bg-gray-100 rounded-xl p-4 w-full`}>
            <Text style={tw`text-sm text-gray-500`}>Course ID</Text>
            <Text style={tw`text-base font-semibold text-gray-800`}>
              #{courseId}
            </Text>
            {method && (
              <>
                <Text style={tw`text-sm text-gray-500 mt-2`}>
                  Payment Method
                </Text>
                <Text style={tw`text-base font-semibold text-gray-800`}>
                  {method}
                </Text>
              </>
            )}
          </View>
        )}

        {/* Action button */}
        <TouchableOpacity
          style={tw`bg-blue-600 rounded-xl py-4 px-12 mt-8 shadow-lg shadow-blue-200`}
          onPress={() => router.replace("/(tabs)/courses")} // Navigate to home/dashboard
          activeOpacity={0.9}
        >
          <Text style={tw`text-white font-bold text-lg`}>Go to Courses</Text>
        </TouchableOpacity>

        <Text style={tw`text-gray-400 text-xs mt-6`}>
          You will receive a confirmation email shortly.
        </Text>
      </View>
    </SafeAreaView>
  );
};

export default EnrollSuccessPage;
