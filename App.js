
import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  StyleSheet
} from 'react-native';

export default function App() {
  const [prompt, setPrompt] = useState('');

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.logo}>AI Video Creator</Text>
      <Text style={styles.subtitle}>
        Create amazing AI videos with Google Veo
      </Text>

      <View style={styles.credits}>
        <Text style={styles.creditText}>⭐ 50 Credits</Text>
      </View>

      <Text style={styles.heading}>Create Your Video</Text>

      <Text style={styles.label}>Describe your video</Text>

      <TextInput
        style={styles.input}
        placeholder="Describe the video you want to create..."
        placeholderTextColor="#888"
        multiline
        value={prompt}
        onChangeText={setPrompt}
      />

      <Text style={styles.label}>AI Video Model</Text>

      <View style={styles.model}>
        <Text style={styles.modelText}>Google Veo</Text>
      </View>

      <TouchableOpacity
        style={styles.button}
        onPress={() => alert('Video generation will be connected soon!')}
      >
        <Text style={styles.buttonText}>✨ Generate Video</Text>
      </TouchableOpacity>

      <Text style={styles.footer}>
        Your imagination, powered by AI.
      </Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0B1020',
    padding: 22,
    paddingTop: 65,
  },
  logo: {
    color: '#FFFFFF',
    fontSize: 29,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  subtitle: {
    color: '#AAB1C5',
    fontSize: 14,
    marginBottom: 25,
  },
  credits: {
    backgroundColor: '#202B48',
    padding: 18,
    borderRadius: 14,
    marginBottom: 30,
  },
  creditText: {
    color: '#FFD76A',
    fontSize: 20,
    fontWeight: 'bold',
  },
  heading: {
    color: '#FFFFFF',
    fontSize: 23,
    fontWeight: 'bold',
    marginBottom: 22,
  },
  label: {
    color: '#FFFFFF',
    fontSize: 16,
    marginBottom: 10,
  },
  input: {
    backgroundColor: '#1A2340',
    color: '#FFFFFF',
    padding: 16,
    borderRadius: 12,
    height: 140,
    textAlignVertical: 'top',
    marginBottom: 25,
  },
  model: {
    backgroundColor: '#1A2340',
    padding: 17,
    borderRadius: 12,
    marginBottom: 30,
  },
  modelText: {
    color: '#FFFFFF',
    fontSize: 17,
  },
  button: {
    backgroundColor: '#7657FF',
    padding: 19,
    borderRadius: 14,
    alignItems: 'center',
  },
  buttonText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
    fontSize: 18,
  },
  footer: {
    color: '#8993AA',
    textAlign: 'center',
    marginTop: 35,
    marginBottom: 40,
  },
});
