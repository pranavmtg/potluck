import { Link } from "expo-router";
import { View, Text, Pressable } from "react-native";

export default function Index() {
  return (
    <View style={{ 
      flex: 1, 
      backgroundColor: "#f8fafc", 
      padding: 24, 
      justifyContent: "center",
      gap: 32 
    }}>
      <View style={{ alignItems: "center", gap: 16 }}>
        <Text style={{ 
          fontSize: 36, 
          fontWeight: "900", 
          color: "#1f2937",
          textAlign: "center"
        }}>
          🍽️ Potluck
        </Text>
        <Text style={{ 
          fontSize: 18, 
          color: "#6b7280", 
          textAlign: "center",
          lineHeight: 28,
          maxWidth: 300
        }}>
          AI-powered recipe generator. Create, tweak, and save your perfect recipes.
        </Text>
      </View>

      <View style={{ gap: 16 }}>
        <Link href="/draft" asChild>
          <Pressable style={({ pressed }) => ({
            backgroundColor: pressed ? "#f3f4f6" : "white",
            paddingVertical: 16,
            paddingHorizontal: 24,
            borderRadius: 16,
            alignItems: "center",
            borderWidth: 2,
            borderColor: "#e5e7eb",
            shadowColor: "#000",
            shadowOffset: { width: 0, height: 2 },
            shadowOpacity: 0.1,
            shadowRadius: 4,
            elevation: 2
          })}>
            <Text style={{ 
              color: "#1f2937", 
              fontSize: 18, 
              fontWeight: "700" 
            }}>
              Start a draft →
            </Text>
          </Pressable>
        </Link>

        <Link href="/saved" asChild>
          <Pressable style={({ pressed }) => ({
            backgroundColor: pressed ? "#f3f4f6" : "white",
            paddingVertical: 16,
            paddingHorizontal: 24,
            borderRadius: 16,
            alignItems: "center",
            borderWidth: 2,
            borderColor: "#e5e7eb"
          })}>
            <Text style={{ 
              color: "#374151", 
              fontSize: 18, 
              fontWeight: "600" 
            }}>
              See saved recipes →
            </Text>
          </Pressable>
        </Link>
      </View>
    </View>
  );
}
