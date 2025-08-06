// app/(tabs)/about.tsx
import { StyleSheet, ScrollView, Image } from 'react-native';
import ParallaxScrollView from '@/components/ParallaxScrollView';
import { ThemedText } from '@/components/ThemedText';
import { ThemedView } from '@/components/ThemedView';

export default function AboutScreen() {
  return (
    <ParallaxScrollView
      headerBackgroundColor={{ light: '#E0F2FE', dark: '#1E3A8A' }}
      headerImage={
        <Image
          source={require('@/assets/images/medbridge-header.png')}
          style={styles.headerImage}
        />
      }
    >
      <ScrollView contentContainerStyle={styles.container}>
        <ThemedView>
          <ThemedText type="title" style={styles.title}>
            About Med Bridge Afrik
          </ThemedText>

          <ThemedText style={styles.paragraph}>
            We’re transforming healthcare access for millions in Africa by connecting patients
            with diaspora‑based doctors, labs, and pharmacies through a secure, modern platform.
          </ThemedText>
        </ThemedView>

        <ThemedView style={styles.section}>
          <ThemedText type="subtitle">Our Mission</ThemedText>
          <ThemedText style={styles.paragraph}>
            Empower communities with accessible, affordable and high-quality healthcare services anytime, anywhere.
          </ThemedText>
        </ThemedView>

        <ThemedView style={styles.section}>
          <ThemedText type="subtitle">Our Impact</ThemedText>
          <ThemedText style={styles.paragraph}>
            Approx. 360,000+ users, millions of program completions, and deep engagement across Africa through our trusted digital care solutions. :contentReference[oaicite:1]{index=1}
          </ThemedText>
        </ThemedView>

        <ThemedView style={styles.section}>
          <ThemedText type="subtitle">Why Choose Us</ThemedText>
          <ThemedText style={styles.paragraph}>
            Evidence-based care, curated by medical experts—delivered using a purpose-built digital platform tailored for African users. :contentReference[oaicite:2]{index=2}
          </ThemedText>
        </ThemedView>

        <ThemedView style={styles.section}>
          <ThemedText type="subtitle">Our Team & Experts</ThemedText>
          <ThemedText style={styles.paragraph}>
            A team of experienced clinicians, advisory experts, and technologists drive our evidence-based mission forward.
          </ThemedText>
        </ThemedView>
      </ScrollView>
    </ParallaxScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 16, backgroundColor: '#F8FAFC' },
  headerImage: {
    width: '100%',
    height: 200,
    resizeMode: 'cover',
  },
  title: {
    fontSize: 24,
    color: '#1E3A8A',
    textAlign: 'center',
    marginBottom: 12,
  },
  subtitle: {
    fontSize: 18,
    color: '#2563EB',
    marginBottom: 8,
  },
  paragraph: {
    fontSize: 14,
    color: '#475569',
    lineHeight: 20,
    marginBottom: 16,
  },
  section: {
    marginTop: 12,
  },
});
