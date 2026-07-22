import { courses } from "@/data";
import { Ionicons } from "@expo/vector-icons";
import { useLocalSearchParams, useRouter } from "expo-router";
import { useState } from "react";
import {
  ActivityIndicator,
  Image,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import tw from "twrnc";

const PaymentPage = () => {
  const [paymentMethod, setPaymentMethod] = useState("EasyPaisa");
  const [isProcessing, setIsProcessing] = useState(false);

  const { id } = useLocalSearchParams();
  const course = courses.find((item) => item.id.toString() === id);
  const router = useRouter();

  const paymentMethods = [
    {
      id: "EasyPaisa",
      label: "EasyPaisa",
      icon: require("@/assets/images/easypaisa.png"),
    },
    {
      id: "JazzCash",
      label: "JazzCash",
      icon: require("@/assets/images/jasscash.png"),
    },
    {
      id: "Bank Transfer",
      label: "Bank Transfer",
      icon: "🏦",
    },
    {
      id: "Debit Card",
      label: "Debit Card",
      icon: require("@/assets/images/debit.png"),
    },
  ];

  const handlePayment = async () => {
    if (isProcessing) return;

    setIsProcessing(true);

    // Simulate payment API call
    try {
      await new Promise((resolve) => setTimeout(resolve, 1500));
      // On success, navigate to enrollment success page
      router.replace({
        pathname: "/course/enroll-success",
        params: { courseId: course?.id, method: paymentMethod }, // optional
      });
    } catch (error) {
      // Handle error (show alert, etc.)
      console.error("Payment failed", error);
      setIsProcessing(false);
    }
  };

  return (
    <SafeAreaView style={tw`flex-1 bg-gray-50`}>
      <View style={tw`px-6 pt-4 pb-2 bg-white border-b border-gray-200`}>
        <View style={tw`flex-row items-center`}>
          <TouchableOpacity onPress={() => router.back()} style={tw`mr-4`}>
            <Ionicons name="arrow-back" size={24} color="#1f2937" />
          </TouchableOpacity>
          <Text style={tw`text-2xl font-bold text-gray-800`}>Checkout</Text>
        </View>
      </View>

      <View style={tw`flex-1 px-6 pt-6 pb-8`}>
        {/* Course Summary */}
        <View style={tw`bg-white rounded-2xl p-4 mb-6 shadow-sm`}>
          <Text style={tw`text-sm text-gray-500 uppercase tracking-wider`}>
            You are purchasing
          </Text>
          <Text style={tw`text-xl font-bold text-gray-800 mt-1`}>
            {course?.title || "Course"}
          </Text>
          <View style={tw`flex-row justify-between items-center mt-2`}>
            <Text style={tw`text-gray-600`}>Total Amount</Text>
            <Text style={tw`text-2xl font-extrabold text-blue-600`}>
              Rs. {course?.fee || 0}
            </Text>
          </View>
        </View>

        <Text style={tw`text-lg font-semibold text-gray-800 mb-4`}>
          Select Payment Method
        </Text>

        {paymentMethods.map((method) => {
          const isSelected = paymentMethod === method.id;
          return (
            <TouchableOpacity
              key={method.id}
              onPress={() => setPaymentMethod(method.id)}
              style={tw`flex-row items-center justify-between bg-white rounded-xl p-4 mb-3 border-2 ${
                isSelected ? "border-blue-500" : "border-transparent"
              } shadow-sm`}
              activeOpacity={0.8}
              disabled={isProcessing}
            >
              <View style={tw`flex-row items-center`}>
                {typeof method.icon === "string" ? (
                  <Text style={tw`text-3xl w-10 text-center`}>
                    {method.icon}
                  </Text>
                ) : (
                  <Image
                    source={method.icon}
                    style={{ width: 40, height: 40 }}
                    resizeMode="contain"
                  />
                )}
                <Text
                  style={tw`ml-3 text-base font-medium ${
                    isSelected ? "text-blue-600" : "text-gray-700"
                  }`}
                >
                  {method.label}
                </Text>
              </View>

              <View
                style={tw`w-6 h-6 rounded-full border-2 ${
                  isSelected ? "border-blue-500" : "border-gray-300"
                } items-center justify-center`}
              >
                {isSelected && (
                  <View style={tw`w-3 h-3 rounded-full bg-blue-500`} />
                )}
              </View>
            </TouchableOpacity>
          );
        })}

        <TouchableOpacity
          style={tw`bg-blue-600 rounded-xl py-4 mt-6 shadow-lg shadow-blue-200 ${
            isProcessing ? "opacity-70" : ""
          }`}
          onPress={handlePayment}
          activeOpacity={0.9}
          disabled={isProcessing}
        >
          {isProcessing ? (
            <ActivityIndicator color="white" size="small" />
          ) : (
            <Text style={tw`text-center text-white font-bold text-lg`}>
              Pay Now
            </Text>
          )}
        </TouchableOpacity>

        <View style={tw`mt-6 flex-row items-center justify-center`}>
          <Ionicons name="lock-closed" size={14} color="#9ca3af" />
          <Text style={tw`text-center text-gray-400 text-xs ml-1`}>
            Secured payment – redirected to gateway
          </Text>
        </View>
      </View>
    </SafeAreaView>
  );
};

export default PaymentPage;
