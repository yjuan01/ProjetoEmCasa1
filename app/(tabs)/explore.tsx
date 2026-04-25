import { StyleSheet, Text, View, FlatList, TouchableOpacity } from "react-native";
import { categories } from "../../constants/categories";
import { useRouter } from "expo-router";

export default function ExplorePage() {
  const router = useRouter();

  const renderCategory = ({ item }: { item: string }) => (
    <TouchableOpacity
      style={styles.categoryCard}
      // @ts-ignore
      onPress={() => router.push(`/category/${item}`)}
    >
      <Text style={styles.categoryName}>{item}</Text>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Explorar Categorias</Text>
      <FlatList
        data={categories}
        renderItem={renderCategory}
        keyExtractor={(item) => item}
        numColumns={2}
        contentContainerStyle={styles.list}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 16,
    textAlign: "center",
  },
  list: {
    paddingBottom: 16,
  },
  categoryCard: {
    flex: 1,
    margin: 8,
    backgroundColor: "#007AFF",
    borderRadius: 8,
    padding: 20,
    alignItems: "center",
    justifyContent: "center",
  },
  categoryName: {
    fontSize: 18,
    color: "#fff",
    fontWeight: "bold",
  },
});