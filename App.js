import { useState } from 'react';
import {
  Text,
  TextInput,
  Button,
  Pressable,
  Switch,
  Alert,
  FlatList,
  View,
  StyleSheet,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const FOODS = [
  { id: '1', name: 'Adobo' },
  { id: '2', name: 'Sinigang' },
  { id: '3', name: 'Lechon' },
  { id: '4', name: 'Halo-halo' },
  { id: '5', name: 'Pancit' },
];

export default function App() {
  const [name, setName] = useState('');
  const [age, setAge] = useState('');
  const [password, setPassword] = useState('');
  const [notes, setNotes] = useState('');
  const [count, setCount] = useState(0);
  const [darkMode, setDarkMode] = useState(false);

  // colors depend on the Switch
  const bg = darkMode ? '#111' : '#fff';
  const textColor = darkMode ? '#fff' : '#000';
    const header = (
    <View>
      <Text style={[styles.title, { color: textColor }]}>Input Lab</Text>

      {/* Procedure 1: TextInput + state */}
      <Text style={[styles.label, { color: textColor }]}>Your name</Text>
      <TextInput
        style={[styles.input, { color: textColor, borderColor: textColor }]}
        value={name}
        onChangeText={setName}
        placeholder="Enter your name"
        placeholderTextColor="#888"
      />
      <Text style={[styles.greeting, { color: textColor }]}>
        Hello, {name}!
      </Text>

      {/* Procedure 2: placeholder + keyboardType */}
      <Text style={[styles.label, { color: textColor }]}>Age (numeric keyboard)</Text>
      <TextInput
        style={[styles.input, { color: textColor, borderColor: textColor }]}
        value={age}
        onChangeText={setAge}
        placeholder="e.g. 19"
        placeholderTextColor="#888"
        keyboardType="numeric"
      />

      {/* Procedure 2: secureTextEntry + multiline (you may remove these afterward) */}
      <TextInput
        style={[styles.input, { color: textColor, borderColor: textColor }]}
        value={password}
        onChangeText={setPassword}
        placeholder="Password"
        placeholderTextColor="#888"
        secureTextEntry
      />
      <TextInput
        style={[styles.input, styles.multiline, { color: textColor, borderColor: textColor }]}
        value={notes}
        onChangeText={setNotes}
        placeholder="Notes (multiline)"
        placeholderTextColor="#888"
        multiline
      />

      {/* Procedure 3: Counter with built-in Button */}
      <Text style={[styles.label, { color: textColor }]}>Counter</Text>
      <View style={styles.row}>
        <Button title="-" onPress={() => setCount(count - 1)} />
        <Text style={[styles.count, { color: textColor }]}>{count}</Text>
        <Button title="+" onPress={() => setCount(count + 1)} />
      </View>

      {/* Procedure 4: Pressable with pressed-state style */}
      <Pressable
        onPress={() => setCount(0)}
        style={({ pressed }) => [
          styles.pressable,
          { backgroundColor: pressed ? '#c0392b' : '#333' },
        ]}
      >
        <Text style={styles.pressableText}>Reset counter (Pressable)</Text>
      </Pressable>

      {/* Procedure 5: Switch for Dark Mode */}
      <View style={styles.row}>
        <Text style={{ color: textColor }}>Dark Mode</Text>
        <Switch value={darkMode} onValueChange={setDarkMode} />
      </View>

      {/* Procedure 6: Alert */}
      <Button
        title="SHOW ALERT"
        onPress={() => Alert.alert('Hello!', 'You pressed the alert button.', [{ text: 'OK' }])}
      />

      <Text style={[styles.title, { color: textColor, marginTop: 20 }]}>
        Favorite Foods
      </Text>
    </View>
  );

    return (
    <SafeAreaView style={[styles.container, { backgroundColor: bg }]}>
      <FlatList
        data={FOODS}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <Text style={[styles.food, { color: textColor }]}>
            {item.id}. {item.name}
          </Text>
        )}
        ListHeaderComponent={header}
        contentContainerStyle={{ padding: 16 }}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  title: { fontSize: 24, fontWeight: 'bold', marginVertical: 8 },
  label: { fontSize: 12, marginTop: 12 },
  input: { borderWidth: 1, borderRadius: 6, padding: 8, marginTop: 4 },
  multiline: { height: 70, textAlignVertical: 'top' },
  greeting: { fontSize: 18, fontWeight: 'bold', marginTop: 8 },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginVertical: 12,
  },
  count: { fontSize: 24, fontWeight: 'bold' },
  pressable: { padding: 12, borderRadius: 6, alignItems: 'center', marginVertical: 8 },
  pressableText: { color: '#fff', fontWeight: 'bold' },
  food: { fontSize: 16, paddingVertical: 8 },
});