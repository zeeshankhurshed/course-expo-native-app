import { courses } from "@/data";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { FlatList, Text, TouchableOpacity, View } from "react-native";
import tw from "twrnc";

const AllCourses = () => {
  const router = useRouter();
  return (
    <View style={tw`flex-1 bg-gray-100`}>
      <FlatList
        data={courses}
        keyExtractor={(item) => item.id.toString()}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 40 }}
        ListHeaderComponent={
          <View style={tw`px-5 py-4`}>
            <Text style={tw`text-xl text-center font-bold mt-4`}>
              All Courses
            </Text>
          </View>
        }
        renderItem={({ item }) => (
          <TouchableOpacity
            activeOpacity={0.8}
            style={tw`bg-white mx-5 mb-4 p-5 rounded-2xl shadow`}
            onPress={() =>
              router.push({
                pathname: "/course/[id]",
                params: { id: item.id },
              })
            }
          >
            <View style={tw`flex-row justify-between items-center`}>
              <View style={tw`flex-1`}>
                <Text style={tw`text-lg font-bold`}>{item.title}</Text>

                <Text style={tw`text-blue-500 mt-1`}>{item.category}</Text>

                <Text style={tw`text-gray-500 mt-2`}>
                  Duration: {item.duration}
                </Text>

                <Text style={tw`text-gray-500`}>
                  Registration: Rs. {item.registrationFee}
                </Text>

                <Text style={tw`text-green-600 font-bold mt-2`}>
                  Rs. {item.fee} ({item.feeType})
                </Text>
              </View>

              <View style={tw`bg-blue-100 rounded-full p-4`}>
                <Ionicons name={item.icon as any} size={28} color="#2563EB" />
              </View>
            </View>
          </TouchableOpacity>
        )}
      />
    </View>
  );
};

export default AllCourses;
