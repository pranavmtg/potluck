import { useState } from "react";
import { View, Text, TextInput, Pressable, ActivityIndicator, Alert, ScrollView } from "react-native";
import { generateDraft, applyTweak } from "../lib/llm";
import { useApp } from "../lib/store";
import { useRouter } from "expo-router";
import { RecipeVersion } from "../lib/types";

export default function Draft() {
  const [pantry, setPantry] = useState("udon, ground turkey, ginger");
  const [goals, setGoals] = useState("~500 cal/serving, 30g protein, 25 min");
  const [draft, setDraft] = useState<RecipeVersion | null>(null);
  const [loading, setLoading] = useState(false);
  const addVersion = useApp((s) => s.addVersion);
  const router = useRouter();

  const onGenerate = async () => {
    setLoading(true);
    try {
      const v = await generateDraft({ pantry, goals });
      setDraft(v);
    } finally {
      setLoading(false);
    }
  };

  const onTweak = async (t: string) => {
    if (!draft) return;
    setLoading(true);
    try {
      const v = await applyTweak(draft, t);
      setDraft(v);
    } finally {
      setLoading(false);
    }
  };

  const onSave = () => {
    if (!draft) {
      Alert.alert("Nothing to save", "Generate a draft first.");
      return;
    }
    addVersion(draft);
    router.push("/saved");
  };

  return (
    <ScrollView style={{ flex: 1, backgroundColor: "#f8fafc" }} contentContainerStyle={{ padding: 24, gap: 20 }}>
      <Text style={{ fontSize: 32, fontWeight: "900", color: "#1f2937" }}>✨ Create Recipe</Text>

      <View style={{ gap: 16 }}>
        <View>
          <Text style={{ fontSize: 18, fontWeight: "700", color: "#374151", marginBottom: 8 }}>Pantry</Text>
          <TextInput
            value={pantry}
            onChangeText={setPantry}
            placeholder="e.g., udon noodles, ground turkey, fresh ginger, soy sauce..."
            style={{ 
              backgroundColor: "white",
              borderWidth: 2, 
              borderColor: "#e5e7eb",
              borderRadius: 16, 
              padding: 16,
              fontSize: 16,
              color: "#374151"
            }}
            multiline
          />
        </View>

        <View>
          <Text style={{ fontSize: 18, fontWeight: "700", color: "#374151", marginBottom: 8 }}>Goals</Text>
          <TextInput
            value={goals}
            onChangeText={setGoals}
            placeholder="e.g., ~500 calories, 30g protein, ready in 25 minutes, spicy..."
            style={{ 
              backgroundColor: "white",
              borderWidth: 2, 
              borderColor: "#e5e7eb",
              borderRadius: 16, 
              padding: 16,
              fontSize: 16,
              color: "#374151"
            }}
            multiline
          />
        </View>
      </View>

      <Pressable
        onPress={onGenerate}
        style={({ pressed }) => ({
          backgroundColor: pressed ? "#1d4ed8" : "#2563eb",
          paddingVertical: 18,
          paddingHorizontal: 24,
          borderRadius: 16,
          alignItems: "center",
          shadowColor: "#2563eb",
          shadowOffset: { width: 0, height: 4 },
          shadowOpacity: 0.3,
          shadowRadius: 8,
          elevation: 4
        })}
      >
        <Text style={{ color: "white", fontSize: 18, fontWeight: "700" }}>
          {loading ? "Generating..." : "Generate"}
        </Text>
      </Pressable>

      {loading && (
        <View style={{ alignItems: "center", padding: 20 }}>
          <ActivityIndicator size="large" color="#2563eb" />
          <Text style={{ marginTop: 12, color: "#6b7280", fontSize: 16 }}>Creating your perfect recipe...</Text>
        </View>
      )}

      {draft && (
        <View style={{ 
          backgroundColor: "white",
          borderRadius: 20, 
          padding: 20,
          shadowColor: "#000",
          shadowOffset: { width: 0, height: 2 },
          shadowOpacity: 0.1,
          shadowRadius: 8,
          elevation: 3
        }}>
          <View style={{ marginBottom: 16 }}>
            <Text style={{ fontSize: 22, fontWeight: "800", color: "#1f2937", marginBottom: 4 }}>
              {draft.card.title}
            </Text>
            <Text style={{ fontSize: 16, color: "#6b7280" }}>
              {draft.card.servings} servings • {draft.card.time}
            </Text>
          </View>

          <View style={{ marginBottom: 20 }}>
            <Text style={{ fontSize: 18, fontWeight: "700", color: "#374151", marginBottom: 12 }}>Ingredients</Text>
            {draft.ingredients.map((ing, i) => (
              <Text key={i} style={{ fontSize: 15, color: "#374151", marginBottom: 4 }}>
                • {ing.name}
                {ing.quantity ? ` — ${ing.quantity}${ing.unit ? " " + ing.unit : ""}` : ""}
              </Text>
            ))}
          </View>

          <View style={{ marginBottom: 20 }}>
            <Text style={{ fontSize: 18, fontWeight: "700", color: "#374151", marginBottom: 12 }}>Steps</Text>
            {draft.card.steps.map((s, i) => (
              <Text key={i} style={{ fontSize: 15, color: "#374151", marginBottom: 4 }}>
                {i + 1}. {s}
              </Text>
            ))}
          </View>

          <View style={{ marginBottom: 20 }}>
            <Text style={{ fontSize: 18, fontWeight: "700", color: "#374151", marginBottom: 12 }}>Tweak</Text>
            <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 8 }}>
              {["Less spicy", "Swap spinach", "4 servings"].map((t) => (
                <Pressable
                  key={t}
                  onPress={() => onTweak(t)}
                  style={({ pressed }) => ({
                    backgroundColor: pressed ? "#f3f4f6" : "white",
                    borderWidth: 2,
                    borderColor: "#e5e7eb",
                    borderRadius: 20,
                    paddingVertical: 8,
                    paddingHorizontal: 16
                  })}
                >
                  <Text style={{ color: "#374151", fontWeight: "600" }}>{t}</Text>
                </Pressable>
              ))}
            </View>
          </View>

          <Pressable
            onPress={onSave}
            style={({ pressed }) => ({
              backgroundColor: pressed ? "#059669" : "#10b981",
              paddingVertical: 16,
              paddingHorizontal: 24,
              borderRadius: 16,
              alignItems: "center",
              shadowColor: "#10b981",
              shadowOffset: { width: 0, height: 4 },
              shadowOpacity: 0.3,
              shadowRadius: 8,
              elevation: 4
            })}
          >
            <Text style={{ color: "white", fontSize: 18, fontWeight: "700" }}>
              Save version
            </Text>
          </Pressable>
        </View>
      )}
    </ScrollView>
  );
}
