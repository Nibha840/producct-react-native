import React, { useState } from "react";
import { View, Text, TextInput, Button, Alert } from "react-native";

export default function AddContactScreen() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");

  const addContact = () => {
    if (!name.trim() || !phone.trim()) {
      Alert.alert("Missing info", "Please enter a name and phone number.");
      return;
    }

    Alert.alert("Contact added", `${name} (${phone})`);
    setName("");
    setPhone("");
  };

  return (
    <View style={{ flex: 1, padding: 20, justifyContent: "center" }}>
      <Text style={{ fontSize: 22, marginBottom: 12 }}>Add Contact</Text>

      <TextInput
        placeholder="Name"
        value={name}
        onChangeText={setName}
        style={{
          height: 50,
          borderColor: "#ccc",
          borderWidth: 1,
          borderRadius: 8,
          paddingHorizontal: 12,
          marginBottom: 12,
        }}
      />

      <TextInput
        placeholder="Phone"
        value={phone}
        onChangeText={setPhone}
        keyboardType="phone-pad"
        style={{
          height: 50,
          borderColor: "#ccc",
          borderWidth: 1,
          borderRadius: 8,
          paddingHorizontal: 12,
          marginBottom: 20,
        }}
      />

      <Button title="Save" onPress={addContact} />
    </View>
  );
}
