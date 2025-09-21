import { View, Text, FlatList } from "react-native";
import { useApp } from "../lib/store";
import RecipeCard from "../components/RecipeCard";

export default function Saved() {
  const saved = useApp((s) => s.saved);

  return (
    <View style={{ flex: 1, backgroundColor: "#f8fafc" }}>
      <View style={{ padding: 24, paddingBottom: 16 }}>
        <Text style={{ fontSize: 32, fontWeight: "900", color: "#1f2937" }}>📚 My Recipes</Text>
      </View>
      
      {saved.length === 0 ? (
        <View style={{ 
          flex: 1, 
          justifyContent: "center", 
          alignItems: "center", 
          padding: 40,
          gap: 16
        }}>
          <Text style={{ fontSize: 48 }}>🍽️</Text>
          <Text style={{ fontSize: 20, fontWeight: "700", color: "#374151", textAlign: "center" }}>
            No saved versions yet.
          </Text>
        </View>
      ) : (
        <FlatList
          data={saved}
          keyExtractor={(v) => v.id}
          renderItem={({ item }) => <RecipeCard v={item} />}
          contentContainerStyle={{ padding: 24, paddingTop: 0, paddingBottom: 40 }}
          showsVerticalScrollIndicator={false}
        />
      )}
    </View>
  );
}
