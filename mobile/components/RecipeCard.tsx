import { View, Text } from "react-native";
import { RecipeVersion } from "../lib/types";

export default function RecipeCard({ v }: { v: RecipeVersion }) {
  return (
    <View style={{ 
      backgroundColor: "white",
      borderRadius: 20, 
      padding: 20,
      marginBottom: 16,
      shadowColor: "#000",
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.1,
      shadowRadius: 8,
      elevation: 3
    }}>
      <View style={{ marginBottom: 16 }}>
        <Text style={{ fontSize: 20, fontWeight: "800", color: "#1f2937", marginBottom: 6 }}>
          {v.card.title}
        </Text>
        <View style={{ flexDirection: "row", alignItems: "center", gap: 8 }}>
          <Text style={{ fontSize: 14, color: "#6b7280", backgroundColor: "#f3f4f6", paddingHorizontal: 8, paddingVertical: 4, borderRadius: 8 }}>
            {v.card.servings} servings
          </Text>
          <Text style={{ fontSize: 14, color: "#6b7280" }}>•</Text>
          <Text style={{ fontSize: 14, color: "#6b7280" }}>
            {v.card.time ?? "time ~"}
          </Text>
        </View>
      </View>

      <View style={{ marginBottom: 16 }}>
        <Text style={{ fontSize: 16, fontWeight: "700", color: "#374151", marginBottom: 8 }}>
          🥘 Ingredients
        </Text>
        <View style={{ gap: 4 }}>
          {v.ingredients.map((ing, i) => (
            <View key={i} style={{ flexDirection: "row", alignItems: "center", gap: 8 }}>
              <Text style={{ fontSize: 16, color: "#10b981" }}>•</Text>
              <Text style={{ fontSize: 15, color: "#374151", flex: 1 }}>
                {ing.name}
                {ing.quantity ? ` — ${ing.quantity}${ing.unit ? " " + ing.unit : ""}` : ""}
              </Text>
            </View>
          ))}
        </View>
      </View>

      <View>
        <Text style={{ fontSize: 16, fontWeight: "700", color: "#374151", marginBottom: 8 }}>
          👨‍🍳 Steps
        </Text>
        <View style={{ gap: 6 }}>
          {v.card.steps.map((s, i) => (
            <View key={i} style={{ flexDirection: "row", gap: 8 }}>
              <View style={{ 
                backgroundColor: "#2563eb", 
                borderRadius: 12, 
                width: 24, 
                height: 24, 
                alignItems: "center", 
                justifyContent: "center" 
              }}>
                <Text style={{ color: "white", fontSize: 12, fontWeight: "700" }}>
                  {i + 1}
                </Text>
              </View>
              <Text style={{ fontSize: 15, color: "#374151", flex: 1, lineHeight: 20 }}>
                {s}
              </Text>
            </View>
          ))}
        </View>
      </View>
    </View>
  );
}
