import React, { useState, useCallback } from "react";
import { View, Text, TextInput, FlatList, TouchableOpacity, Linking, StyleSheet } from "react-native";
import debounce from "lodash.debounce";
import { searchAddress } from "../services/api";

const AddressSearchScreen = () => {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);

  const handleSearch = async (text) => {
    setQuery(text);
    if (text.trim().length === 0) {
      setResults([]);
      return;
    }
    const data = await searchAddress(text);
    setResults(data);
  };

  // debounce 1s
  const debouncedSearch = useCallback(debounce(handleSearch, 1000), []);

  const openInGoogleMaps = (lat, lon) => {
    const url = `https://www.google.com/maps/dir/?api=1&destination=${lat},${lon}`;
    Linking.openURL(url);
  };

  const highlightText = (text, keyword) => {
    if (!keyword) return <Text>{text}</Text>;
    const regex = new RegExp(`(${keyword})`, "gi");
    const parts = text.split(regex);
    return parts.map((part, index) =>
      regex.test(part) ? (
        <Text key={index} style={styles.highlight}>{part}</Text>
      ) : (
        <Text key={index}>{part}</Text>
      )
    );
  };

  return (
    <View style={styles.container}>
      <TextInput
        style={styles.input}
        placeholder="Search address..."
        onChangeText={debouncedSearch}
        autoCapitalize="none"
        clearButtonMode="always"
        autoCorrect={true}   // bật để gõ dấu tiếng Việt
        keyboardType="default"
      />
      <FlatList
        data={results}
        keyExtractor={(item, index) => index.toString()}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.item}
            onPress={() => openInGoogleMaps(item.lat, item.lon)}
          >
            {highlightText(item.display_name, query)}
          </TouchableOpacity>
        )}
      />
    </View>
  );
};

export default AddressSearchScreen;

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: "#fff" , paddingTop: 100},
  input: {
    borderWidth: 1, borderColor: "#ccc",
    borderRadius: 8, padding: 10, marginBottom: 10
  },
  item: { paddingVertical: 12, borderBottomWidth: 1, borderBottomColor: "#eee" },
  highlight: { fontWeight: "bold", color: "black" }
});
