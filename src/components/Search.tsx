import { Ionicons } from "@expo/vector-icons";
import { TextInput, View } from "react-native";
import tw from "twrnc";

const Search = () => {
  return (
    <View style={tw`flex-row items-center bg-gray-200 rounded-lg mt-6 p-3`}>
      <Ionicons name="search-outline" size={24} color="black" />
      <TextInput placeholder="Search" style={tw`ml-2`} />
      <Ionicons
        name="search-outline"
        size={24}
        color="white"
        style={tw`absolute right-0 top-0 p-5 bg-blue-500 rounded-lg `}
      />
    </View>
  );
};

export default Search;
