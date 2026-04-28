import { useState } from 'react';
import { StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { askOracle } from '../../oracle';

export default function App() {
  const [message, setMessage] = useState('');
  const [response, setResponse] = useState('Your Oracle is ready.');
  const [loading, setLoading] = useState(false);

  async function send() {
    if (!message.trim()) return;
    setLoading(true);
    const reply = await askOracle(message);
    setResponse(reply);
    setLoading(false);
    setMessage('');
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>FORMA</Text>
      <Text style={styles.subtitle}>Oracle</Text>
      <Text style={styles.response}>{loading ? 'Thinking...' : response}</Text>
      <TextInput
        style={styles.input}
        value={message}
        onChangeText={setMessage}
        placeholder="Ask your Oracle..."
        onSubmitEditing={send}
      />
      <TouchableOpacity style={styles.button} onPress={send}>
        <Text style={styles.buttonText}>Send</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#000', padding: 24, justifyContent: 'center' },
  title: { color: '#fff', fontSize: 28, fontWeight: '700', letterSpacing: 6 },
  subtitle: { color: '#666', fontSize: 12, letterSpacing: 4, marginBottom: 40 },
  response: { color: '#fff', fontSize: 16, lineHeight: 26, marginBottom: 40, minHeight: 80 },
  input: { backgroundColor: '#111', color: '#fff', padding: 16, borderRadius: 8, marginBottom: 12, fontSize: 14 },
  button: { backgroundColor: '#fff', padding: 16, borderRadius: 8, alignItems: 'center' },
  buttonText: { color: '#000', fontWeight: '600', fontSize: 14 },
});