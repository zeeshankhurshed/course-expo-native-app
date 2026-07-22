import { Ionicons } from "@expo/vector-icons";
import { Image, ScrollView, Text, TouchableOpacity, View } from "react-native";
import tw from "twrnc";

const Completed = () => {
  const completedCourses = [
    {
      id: 1,
      title: "React Native Mobile App Development",
      instructor: "Zeeshan Khursheed",
      completedDate: "July 10, 2026",
      image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3",
    },
    {
      id: 2,
      title: "MERN Stack Full Stack Development",
      instructor: "Web Development Academy",
      completedDate: "June 20, 2026",
      image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085",
    },
  ];

  return (
    <ScrollView style={tw`flex-1 bg-gray-100 px-4 pt-5`}>
      <Text style={tw`text-2xl font-bold mb-4`}>Completed Courses</Text>

      {completedCourses.map((course) => (
        <View
          key={course.id}
          style={tw`bg-white rounded-2xl mb-4 overflow-hidden shadow`}
        >
          <Image source={{ uri: course.image }} style={tw`w-full h-40`} />

          <View style={tw`p-4`}>
            {/* Completed Badge */}
            <View style={tw`flex-row items-center mb-2`}>
              <Ionicons name="checkmark-circle" size={22} color="green" />

              <Text style={tw`text-green-600 font-bold ml-2`}>Completed</Text>
            </View>

            <Text style={tw`text-lg font-bold`}>{course.title}</Text>

            <Text style={tw`text-gray-500 mt-1`}>
              Instructor: {course.instructor}
            </Text>

            <Text style={tw`text-gray-500 mt-2`}>
              Completed on: {course.completedDate}
            </Text>

            {/* Certificate Button */}
            <TouchableOpacity
              style={tw`bg-purple-600 mt-5 py-3 rounded-xl flex-row justify-center items-center`}
            >
              <Ionicons name="ribbon" size={20} color="white" />

              <Text style={tw`text-white font-bold ml-2`}>
                View Certificate
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      ))}
    </ScrollView>
  );
};

export default Completed;
