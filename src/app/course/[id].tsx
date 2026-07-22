import { courses } from "@/data";
import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { useLocalSearchParams, useRouter } from "expo-router";
import { ScrollView, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import tw from "twrnc";

const CourseDetail = () => {
  const { id } = useLocalSearchParams();
  const router = useRouter();

  const course = courses.find((item) => item.id.toString() === id);

  if (!course) {
    return (
      <SafeAreaView style={tw`flex-1 justify-center items-center bg-gray-100`}>
        <Text style={tw`text-xl font-bold text-gray-600`}>
          Course Not Found
        </Text>
      </SafeAreaView>
    );
  }

  // Map each detail to an icon and color
  const details = [
    {
      label: "Duration",
      value: course.duration,
      icon: "time-outline",
      color: "#3B82F6",
    },
    {
      label: "Registration Fee",
      value: `Rs. ${course.registrationFee}`,
      icon: "card-outline",
      color: "#10B981",
    },
    {
      label: "Course Fee",
      value: `Rs. ${course.fee}`,
      icon: "cash-outline",
      color: "#F59E0B",
    },
    {
      label: "Fee Type",
      value: course.feeType,
      icon: "pricetag-outline",
      color: "#8B5CF6",
    },
  ];

  return (
    <SafeAreaView style={tw`flex-1`}>
      <LinearGradient
        colors={["#EFF6FF", "#DBEAFE"]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={tw`flex-1`}
      >
        <ScrollView contentContainerStyle={tw`p-5 pt-8`}>
          {/* Card */}
          <View
            style={tw`bg-white rounded-3xl p-6 shadow-xl shadow-blue-100/50`}
          >
            <TouchableOpacity onPress={() => router.back()}>
              <Text style={tw`text-gray-500 font-bold text-sm underline`}>
                Back
              </Text>
            </TouchableOpacity>
            {/* Icon with background circle */}
            <View style={tw`items-center mb-4`}>
              <View
                style={tw`w-24 h-24 rounded-full bg-blue-100 items-center justify-center`}
              >
                <Ionicons name={course.icon as any} size={48} color="#2563EB" />
              </View>
            </View>

            {/* Title & Category */}
            <Text style={tw`text-2xl font-bold text-center text-gray-800 mb-1`}>
              {course.title}
            </Text>
            <View style={tw`flex-row justify-center items-center mb-6`}>
              <View style={tw`bg-blue-50 px-3 py-1 rounded-full`}>
                <Text style={tw`text-sm font-medium text-blue-600`}>
                  {course.category}
                </Text>
              </View>
            </View>

            {/* Divider */}
            <View style={tw`h-0.5 bg-gray-200 mb-6`} />

            {/* Details list */}
            <View style={tw`py-4`}>
              {details.map((item, index) => (
                <View key={index} style={tw`flex-row items-center`}>
                  <View
                    style={tw`w-8 h-8 rounded-full items-center justify-center bg-gray-100 mr-3`}
                  >
                    <Ionicons
                      name={item.icon as any}
                      size={18}
                      color={item.color}
                    />
                  </View>
                  <View style={tw`flex-1`}>
                    <Text style={tw`text-xs font-medium text-gray-500`}>
                      {item.label}
                    </Text>
                    <Text style={tw`text-base font-semibold text-gray-800`}>
                      {item.value}
                    </Text>
                  </View>
                </View>
              ))}
            </View>

            {/* Enroll Button */}
            <TouchableOpacity
              activeOpacity={0.8}
              style={tw`mt-8 overflow-hidden rounded-full shadow-lg shadow-blue-500/30`}
              onPress={() =>
                router.push({
                  pathname: "/course/enroll",
                  params: { id: course.id },
                })
              }
            >
              <LinearGradient
                colors={["#3B82F6", "#2563EB"]}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 0 }}
                style={tw`py-4 px-6 items-center`}
              >
                <Text style={tw`text-white text-lg font-bold`}>Enroll Now</Text>
              </LinearGradient>
            </TouchableOpacity>
          </View>

          {/* Footer note */}
          <Text style={tw`text-center text-gray-400 text-xs mt-6`}>
            Secure your spot today • Limited seats available
          </Text>
        </ScrollView>
      </LinearGradient>
    </SafeAreaView>
  );
};

export default CourseDetail;
