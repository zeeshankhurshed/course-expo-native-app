import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { signOut } from "firebase/auth";
import { Image, ScrollView, Text, TouchableOpacity, View } from "react-native";
import tw from "twrnc";
import { auth } from "../../../firebaseConfig";

const Profile = () => {
  const router = useRouter();

  const user = auth.currentUser;

  const handleLogout = async () => {
    await signOut(auth);
    router.replace("/sign-in");
  };

  return (
    <ScrollView style={tw`flex-1 bg-gray-100`}>
      {/* Profile Header */}
      <View
        style={tw`bg-blue-600 h-48 rounded-b-3xl items-center justify-center`}
      >
        <Image
          source={{
            uri:
              user?.photoURL ||
              "https://cdn-icons-png.flaticon.com/512/149/149071.png",
          }}
          style={tw`w-24 h-24 rounded-full border-4 border-white`}
        />

        <Text style={tw`text-white text-xl font-bold mt-2`}>
          {user?.displayName || "Student"}
        </Text>

        <Text style={tw`text-blue-100`}>{user?.email}</Text>
      </View>

      {/* Profile Options */}
      <View style={tw`px-5 mt-2`}>
        <ProfileItem icon="person-outline" title="Edit Profile" />

        <ProfileItem icon="book-outline" title="My Courses" />

        <ProfileItem icon="ribbon-outline" title="Certificates" />

        <ProfileItem icon="heart-outline" title="Wishlist" />

        <ProfileItem icon="card-outline" title="Payment" />

        <ProfileItem icon="settings-outline" title="Settings" />

        <ProfileItem icon="help-circle-outline" title="Help & Support" />

        {/* Logout */}
        <TouchableOpacity
          onPress={handleLogout}
          style={tw`bg-red-500 mt-2 p-4 rounded-xl flex-row items-center`}
        >
          <Ionicons name="log-out-outline" size={22} color="white" />

          <Text style={tw`text-white font-bold ml-3`}>Logout</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
};

const ProfileItem = ({ icon, title }: { icon: any; title: string }) => {
  return (
    <TouchableOpacity
      style={tw`bg-white p-4 rounded-xl mb-3 flex-row items-center`}
    >
      <Ionicons name={icon} size={24} color="#2563eb" />

      <Text style={tw`ml-4 text-lg`}>{title}</Text>
    </TouchableOpacity>
  );
};

export default Profile;
