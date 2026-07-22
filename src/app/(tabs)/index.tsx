import Category from "@/components/Category";
import Search from "@/components/Search";
import { useAuth } from "@/context/AuthProvider";
import { courses } from "@/data";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { signOut } from "firebase/auth";
import {
  ActivityIndicator,
  Alert,
  FlatList,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import tw from "twrnc";
import { auth } from "../../../firebaseConfig";

const Home = () => {
  const { user, loading } = useAuth();
  const router = useRouter();

  if (loading) {
    // still restoring session — show a spinner, NOT "no user logged in"
    return (
      <View style={tw`flex-1 justify-center items-center`}>
        <ActivityIndicator size="large" />
      </View>
    );
  }

  if (!user) {
    return (
      <View style={tw`flex-1 justify-center items-center`}>
        <Text style={tw`text-lg`}>No user logged in</Text>
      </View>
    );
  }

  const handleLogout = async () => {
    try {
      await signOut(auth);
      Alert.alert("Success", "Logged out successfully");

      // better than back (go to auth screen)
      router.replace("/(welcome)/welcome");
    } catch (error: any) {
      Alert.alert("Error", error.message);
    }
  };

  return (
    <View style={tw`flex-1 bg-gray-100`}>
      <FlatList
        data={courses}
        keyExtractor={(item) => item.id.toString()}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 40 }}
        ListHeaderComponent={
          <View style={tw`px-5 pt-16`}>
            <View style={tw`flex-row items-center justify-between`}>
              <Ionicons
                name="menu"
                size={20}
                color="black"
                style={tw`p-2 bg-gray-200 rounded-full`}
              />

              <View>
                <Text style={tw`text-xl font-bold`}>
                  Hi, {user.displayName || "User"} 👋
                </Text>

                <Text style={tw`text-gray-500 text-xs`}>
                  What do you want to learn today?
                </Text>
              </View>

              <TouchableOpacity onPress={handleLogout}>
                <Ionicons name="log-out-outline" size={24} color="red" />
              </TouchableOpacity>
            </View>

            <View>
              <Search />
              <Category />
            </View>

            <Text style={tw`text-2xl font-bold mt-8 mb-5`}>
              Popular Courses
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

export default Home;
