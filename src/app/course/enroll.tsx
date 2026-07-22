import { courses } from "@/data";
import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { useLocalSearchParams, useRouter } from "expo-router";
import { addDoc, collection, serverTimestamp } from "firebase/firestore";
import { useState } from "react";
import {
  ScrollView,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { RadioButton } from "react-native-paper";
import { SafeAreaView } from "react-native-safe-area-context";
import tw from "twrnc";

import { auth, db } from "../../../firebaseConfig";

const Enroll = () => {
  const { id } = useLocalSearchParams();
  const router = useRouter();

  const [paymentMethod, setPaymentMethod] = useState("Cash");

  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);

  const course = courses.find((item) => item.id.toString() === id);

  const handleEnrollment = async () => {
    if (!course) return;

    if (!fullName || !phone || !email) {
      alert("Please fill all fields");
      return;
    }

    try {
      setLoading(true);

      const user = auth.currentUser;
      // console.log(auth.currentUser);
      const docRef = await addDoc(collection(db, "enrollments"), {
        userId: user?.uid,

        courseId: course.id,
        courseTitle: course.title,
        courseFee: course.fee,

        fullName,
        phone,
        email,

        paymentMethod,

        paymentStatus: "pending",
        status: "pending",

        createdAt: serverTimestamp(),
      });

      router.push({
        pathname: "/course/payment-page",
        params: {
          enrollmentId: docRef.id,
          id: course.id.toString(),
        },
      });
    } catch (error) {
      console.log(error);
      alert("Enrollment failed");
    } finally {
      setLoading(false);
    }
  };
  return (
    <SafeAreaView style={{ flex: 1 }}>
      <LinearGradient
        colors={["#EFF6FF", "#DBEAFE"]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={tw`flex-1`}
      >
        <ScrollView contentContainerStyle={tw`p-5 pt-6`}>
          <TouchableOpacity onPress={() => router.back()}>
            <Text style={tw`text-blue-600 font-bold`}>← Back</Text>
          </TouchableOpacity>

          <Text style={tw`text-2xl font-bold text-gray-800 mt-2`}>
            Enroll in Course
          </Text>

          <Text style={tw`text-gray-500 mb-3`}>
            Secure your spot today • Limited seats available
          </Text>

          {course && (
            <>
              <View
                style={tw`bg-white rounded-3xl p-5 flex-row items-center shadow-lg`}
              >
                <Ionicons name={course.icon as any} size={70} color="#2563EB" />

                <View style={tw`ml-4`}>
                  <Text style={tw`text-xl font-bold`}>{course.title}</Text>

                  <Text style={tw`text-gray-500`}>{course.duration}</Text>
                </View>
              </View>

              <View style={tw`flex-row justify-between mt-3`}>
                <Text style={tw`text-lg font-bold`}>Course Fee</Text>

                <Text style={tw`text-lg font-bold text-blue-600`}>
                  Rs. {course.fee}
                </Text>
              </View>

              <View style={tw`mt-3`}>
                <Text style={tw`font-semibold mb-2`}>Full Name</Text>

                <TextInput
                  placeholder="Enter your full name"
                  value={fullName}
                  onChangeText={setFullName}
                  style={tw`border border-gray-300 rounded-xl px-4 py-3 mb-2`}
                />

                <Text style={tw`font-semibold mb-2`}>Phone Number</Text>

                <TextInput
                  placeholder="03xxxxxxxxx"
                  keyboardType="phone-pad"
                  value={phone}
                  onChangeText={setPhone}
                  style={tw`border border-gray-300 rounded-xl px-4 py-3 mb-2`}
                />

                <Text style={tw`font-semibold mb-2`}>Email</Text>

                <TextInput
                  placeholder="abc@gmail.com"
                  keyboardType="email-address"
                  autoCapitalize="none"
                  value={email}
                  onChangeText={setEmail}
                  style={tw`border border-gray-300 rounded-xl px-4 py-3 mb-2`}
                />

                <Text style={tw`font-semibold mb-2`}>Payment Method</Text>

                <RadioButton.Group
                  onValueChange={setPaymentMethod}
                  value={paymentMethod}
                >
                  <View style={tw`bg-white rounded-2xl p-4 shadow`}>
                    <View style={tw`flex-row items-center justify-between`}>
                      <Text>Cash</Text>

                      <RadioButton value="Cash" />
                    </View>

                    <View style={tw`flex-row items-center justify-between`}>
                      <Text>Online</Text>

                      <RadioButton value="Online" />
                    </View>
                  </View>
                </RadioButton.Group>

                <TouchableOpacity
                  style={tw`bg-blue-600 rounded-xl mt-3 py-4`}
                  onPress={handleEnrollment}
                  disabled={loading}
                >
                  <Text style={tw`text-white text-center font-bold text-lg`}>
                    {loading ? "Please wait..." : "Confirm Enrollment"}
                  </Text>
                </TouchableOpacity>
              </View>
            </>
          )}
        </ScrollView>
      </LinearGradient>
    </SafeAreaView>
  );
};

export default Enroll;
