import { courses } from "@/data";
import { Ionicons } from "@expo/vector-icons";
import { FlatList, Text, View } from "react-native";
import tw from "twrnc";

const ITEM_WIDTH = 80; // width of each item + margin, adjust as needed

const Category = () => {
  return (
    <View>
      <View style={tw`flex-row items-center justify-between mt-8 mb-5`}>
        <Text style={tw`text-xl font-bold`}>Categories</Text>
        <Text style={tw`text-blue-500 text-sm font-bold`}>See All</Text>
      </View>

      <FlatList
        data={courses}
        horizontal
        showsHorizontalScrollIndicator={false}
        keyExtractor={(item) => item.id.toString()}
        contentContainerStyle={tw`pr-4`}
        snapToInterval={ITEM_WIDTH}
        decelerationRate="fast"
        snapToAlignment="start"
        renderItem={({ item }) => (
          <View style={[tw`items-center mr-5`, { width: ITEM_WIDTH - 20 }]}>
            <View
              style={tw`w-16 h-16 rounded-full bg-blue-100 items-center justify-center`}
            >
              <Ionicons
                name={item.icon as keyof typeof Ionicons.glyphMap}
                size={30}
                color="#2563EB"
              />
            </View>

            <Text
              style={tw`mt-2 text-xs font-semibold text-center w-18`}
              numberOfLines={2}
            >
              {item.title}
            </Text>
          </View>
        )}
      />
    </View>
  );
};

export default Category;
