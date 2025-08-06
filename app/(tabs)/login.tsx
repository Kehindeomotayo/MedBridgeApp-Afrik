import { useState } from 'react';
import { TextInput, TouchableOpacity, StyleSheet } from 'react-native';
import { router } from 'expo-router';

import { ThemedText } from '@/components/ThemedText';
import { ThemedView } from '@/components/ThemedView';
import { Colors } from '@/constants/Colors';
import { useColorScheme } from '@/hooks/useColorScheme';

export default function LoginScreen() {
  const colorScheme = useColorScheme();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = () => {
    // TODO: handle login logic (API call)
    console.log('Logging in with', { email, password });
  };

  return (
    <ThemedView style={[styles.container, { backgroundColor: Colors[colorScheme].background }]}>
      <ThemedText type="title" style={styles.title}>Welcome Back</ThemedText>
      <ThemedText type="default" style={styles.subtitle}>Login to your account</ThemedText>

      <TextInput
        style={[
          styles.input,
          {
            borderColor: Colors[colorScheme].border,
            backgroundColor: Colors[colorScheme].secondaryBackground,
            color: Colors[colorScheme].text,
          },
        ]}
        placeholder="Email"
        placeholderTextColor={Colors[colorScheme].textDim}
        keyboardType="email-address"
        value={email}
        onChangeText={setEmail}
      />
      <TextInput
        style={[
          styles.input,
          {
            borderColor: Colors[colorScheme].border,
            backgroundColor: Colors[colorScheme].secondaryBackground,
            color: Colors[colorScheme].text,
          },
        ]}
        placeholder="Password"
        placeholderTextColor={Colors[colorScheme].textDim}
        secureTextEntry
        value={password}
        onChangeText={setPassword}
      />

      <TouchableOpacity
        style={[styles.button, { backgroundColor: Colors[colorScheme].tint }]}
        onPress={handleLogin}
      >
        <ThemedText type="defaultSemiBold" style={styles.buttonText}>Login</ThemedText>
      </TouchableOpacity>

      <ThemedText style={styles.link}>
        Don’t have an account?{' '}
        <ThemedText type="link" onPress={() => router.push('/register')}>
          Sign up
        </ThemedText>
      </ThemedText>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 24,
    flex: 1,
    justifyContent: 'center',
  },
  title: {
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    marginBottom: 24,
  },
  input: {
    borderWidth: 1,
    padding: 12,
    borderRadius: 8,
    marginBottom: 16,
    fontSize: 16,
  },
  button: {
    padding: 14,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 8,
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
  },
  link: {
    marginTop: 24,
    textAlign: 'center',
  },
});
