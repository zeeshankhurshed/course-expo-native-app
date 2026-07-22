import { Ionicons } from "@expo/vector-icons";
import { Image, ScrollView, Text, TouchableOpacity, View } from "react-native";
import tw from "twrnc";

const Inprogress = () => {
  const courses = [
    {
      id: 1,
      title: "React Native Mobile App Development",
      instructor: "Zeeshan Khursheed",
      progress: 65,
      image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3",
    },
    {
      id: 2,
      title: "MERN Stack Complete Course",
      instructor: "Web Development Academy",
      progress: 35,
      image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085",
    },
  ];

  return (
    <ScrollView style={tw`flex-1 bg-gray-100 px-4 pt-5`}>
      <Text style={tw`text-2xl font-bold mb-4`}>In Progress Courses</Text>

      {courses.map((course) => (
        <View
          key={course.id}
          style={tw`bg-white rounded-2xl mb-4 overflow-hidden shadow`}
        >
          <Image source={{ uri: course.image }} style={tw`w-full h-40`} />

          <View style={tw`p-4`}>
            <Text style={tw`text-lg font-bold`}>{course.title}</Text>

            <Text style={tw`text-gray-500 mt-1`}>{course.instructor}</Text>

            {/* Progress */}
            <View style={tw`mt-4`}>
              <View style={tw`flex-row justify-between mb-2`}>
                <Text style={tw`text-gray-600`}>Progress</Text>

                <Text style={tw`font-bold`}>{course.progress}%</Text>
              </View>

              <View style={tw`h-2 bg-gray-200 rounded-full`}>
                <View
                  style={[
                    tw`h-2 bg-blue-600 rounded-full`,
                    {
                      width: `${course.progress}%`,
                    },
                  ]}
                />
              </View>
            </View>

            {/* Continue Button */}
            <TouchableOpacity
              style={tw`bg-blue-600 mt-5 py-3 rounded-xl flex-row justify-center items-center`}
            >
              <Ionicons name="play" size={18} color="white" />

              <Text style={tw`text-white font-bold ml-2`}>
                Continue Learning
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      ))}
    </ScrollView>
  );
};

export default Inprogress;
