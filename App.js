
import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  StatusBar,
  Alert
} from 'react-native';

export default function App() {
  const [prompt, setPrompt] = useState('');
  const [style, setStyle] = useState('Cinematic');
  const [duration, setDuration] = useState('8 seconds');
  const [credits, setCredits] = useState(50);

  const stylesList = [
    'Cinematic',
    'Realistic',
    'Anime',
    'Cartoon',
    '3D Animation',
    'Fantasy'
  ];

  const durations = ['8 seconds', '15 seconds', '30 seconds'];

  const generateVideo = () => {
    if (!prompt.trim()) {
      Alert.alert('Missing Prompt', 'Please describe the video you want to create.');
      return;
    }

    Alert.alert(
      'Coming Soon',
      'AI video generation will be connected soon. Your credits have not been deducted.'
    );
  };

  return (
    <ScrollView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#080D1B" />

      <View style={styles.header}>
        <View>
          <Text style={styles.logo}>AI VIDEO<Text style={styles.logoAccent}> CREATOR</Text></Text>
          <Text style={styles.subtitle}>Turn your imagination into videos</Text>
        </View>
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>AI</Text>
        </View>
      </View>

      <View style={styles.creditCard}>
        <View>
          <Text style={styles.creditLabel}>YOUR BALANCE</Text>
          <Text style={styles.creditNumber}>⭐ {credits} Credits</Text>
          <Text style={styles.creditSmall}>Available for video creation</Text>
        </View>
        <Text style={styles.creditIcon}>✨</Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.heading}>Create Your Video</Text>
        <Text style={styles.description}>
          Describe your idea and let AI bring it to life.
        </Text>

        <Text style={styles.label}>VIDEO PROMPT</Text>
        <TextInput
          style={styles.input}
          placeholder="Example: A beautiful lion walking through a magical forest..."
          placeholderTextColor="#77819A"
          multiline
          value={prompt}
          onChangeText={setPrompt}
        />

        <Text style={styles.label}>VIDEO STYLE</Text>
        <View style={styles.options}>
          {stylesList.map((item) => (
            <TouchableOpacity
              key={item}
              style={[
                styles.option,
                style === item && styles.selectedOption
              ]}
              onPress={() => setStyle(item)}
            >
              <Text style={[
                styles.optionText,
                style === item && styles.selectedText
              ]}>
                {item}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        <Text style={styles.label}>VIDEO DURATION</Text>
        <View style={styles.durationRow}>
          {durations.map((item) => (
            <TouchableOpacity
              key={item}
              style={[
                styles.duration,
                duration === item && styles.selectedDuration
              ]}
              onPress={() => setDuration(item)}
            >
              <Text style={[
                styles.durationText,
                duration === item && styles.selectedText
              ]}>
                {item}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        <View style={styles.modelCard}>
          <View>
            <Text style={styles.modelLabel}>AI VIDEO MODEL</Text>
            <Text style={styles.modelName}>Google Veo</Text>
            <Text style={styles.modelDescription}>High quality AI video generation</Text>
          </View>
          <Text style={styles.modelIcon}>🎬</Text>
        </View>

        <TouchableOpacity
          style={styles.generateButton}
          onPress={generateVideo}
        >
          <Text style={styles.generateText}>✨ Generate Video</Text>
        </TouchableOpacity>

        <Text style={styles.notice}>
          Your credits will only be used when video generation is connected.
        </Text>
      </View>

      <View style={styles.bottomCard}>
        <Text style={styles.bottomTitle}>Your imagination has no limits.</Text>
        <Text style={styles.bottomText}>
          Create amazing videos with the power of artificial intelligence.
        </Text>
      </View>

      <Text style={styles.footer}>AI VIDEO CREATOR • VERSION 1.0</Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#080D1B',
    paddingHorizontal: 20,
    paddingTop: 55
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 28
  },
  logo: {
    color: '#FFFFFF',
    fontSize: 21,
    fontWeight: '900'
  },
  logoAccent: {
    color: '#8B70FF'
  },
  subtitle: {
    color: '#929CB5',
    fontSize: 12,
    marginTop: 6
  },
  avatar: {
    width: 45,
    height: 45,
    borderRadius: 15,
    backgroundColor: '#7657FF',
    justifyContent: 'center',
    alignItems: 'center'
  },
  avatarText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
    fontSize: 17
  },
  creditCard: {
    backgroundColor: '#20264A',
    borderRadius: 20,
    padding: 22,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 32,
    borderWidth: 1,
    borderColor: '#37366D'
  },
  creditLabel: {
    color: '#AEB5D1',
    fontSize: 11,
    fontWeight: 'bold',
    letterSpacing: 1
  },
  creditNumber: {
    color: '#FFD76A',
    fontSize: 24,
    fontWeight: 'bold',
    marginTop: 8
  },
  creditSmall: {
    color: '#AEB5D1',
    fontSize: 11,
    marginTop: 6
  },
  creditIcon: {
    fontSize: 38
  },
  section: {
    marginBottom: 25
  },
  heading: {
    color: '#FFFFFF',
    fontSize: 25,
    fontWeight: 'bold'
  },
  description: {
    color: '#929CB5',
    fontSize: 13,
    marginTop: 7,
    marginBottom: 27
  },
  label: {
    color: '#DCE1F2',
    fontSize: 12,
    fontWeight: 'bold',
    letterSpacing: 1,
    marginBottom: 12,
    marginTop: 8
  },
  input: {
    backgroundColor: '#151D32',
    borderColor: '#293653',
    borderWidth: 1,
    color: '#FFFFFF',
    padding: 17,
    borderRadius: 15,
    height: 135,
    textAlignVertical: 'top',
    fontSize: 14,
    marginBottom: 22
  },
  options: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
    marginBottom: 22
  },
  option: {
    backgroundColor: '#151D32',
    paddingVertical: 11,
    paddingHorizontal: 14,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#293653'
  },
  selectedOption: {
    backgroundColor: '#7657FF',
    borderColor: '#A18AFF'
  },
  optionText: {
    color: '#B8C1D8',
    fontSize: 12
  },
  selectedText: {
    color: '#FFFFFF',
    fontWeight: 'bold'
  },
  durationRow: {
    flexDirection: 'row',
    gap: 10,
    marginBottom: 24
  },
  duration: {
    flex: 1,
    backgroundColor: '#151D32',
    borderWidth: 1,
    borderColor: '#293653',
    borderRadius: 10,
    paddingVertical: 13,
    alignItems: 'center'
  },
  selectedDuration: {
    backgroundColor: '#7657FF',
    borderColor: '#A18AFF'
  },
  durationText: {
    color: '#B8C1D8',
    fontSize: 11,
    fontWeight: '600'
  },
  modelCard: {
    backgroundColor: '#151D32',
    borderRadius: 15,
    borderWidth: 1,
    borderColor: '#293653',
    padding: 17,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 22
  },
  modelLabel: {
    color: '#929CB5',
    fontSize: 10,
    fontWeight: 'bold',
    letterSpacing: 1
  },
  modelName: {
    color: '#FFFFFF',
    fontSize: 17,
    fontWeight: 'bold',
    marginTop: 6
  },
  modelDescription: {
    color: '#929CB5',
    fontSize: 11,
    marginTop: 5
  },
  modelIcon: {
    fontSize: 32
  },
  generateButton: {
    backgroundColor: '#7657FF',
    borderRadius: 15,
    padding: 19,
    alignItems: 'center',
    elevation: 5
  },
  generateText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
    fontSize: 17
  },
  notice: {
    color: '#8993AA',
    fontSize: 10,
    textAlign: 'center',
    marginTop: 13,
    lineHeight: 17
  },
  bottomCard: {
    backgroundColor: '#151D32',
    padding: 20,
    borderRadius: 16,
    marginTop: 15,
    borderWidth: 1,
    borderColor: '#293653'
  },
  bottomTitle: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold'
  },
  bottomText: {
    color: '#929CB5',
    fontSize: 12,
    lineHeight: 19,
    marginTop: 8
  },
  footer: {
    color: '#69738C',
    textAlign: 'center',
    fontSize: 10,
    marginTop: 28,
    marginBottom: 35
  }
});
