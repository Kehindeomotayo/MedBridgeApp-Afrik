import { Image } from 'expo-image';
import { StyleSheet, TouchableOpacity, View, ScrollView } from 'react-native';
import { useRouter } from 'expo-router';
import { FontAwesome5, MaterialIcons, Ionicons, Entypo } from '@expo/vector-icons';

import { ThemedText } from '@/components/ThemedText';
import { ThemedView } from '@/components/ThemedView';
import ParallaxScrollView from '@/components/ParallaxScrollView';

export default function HomeScreen() {
  const router = useRouter();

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
      <ScrollView showsVerticalScrollIndicator={false}>
        <ThemedView style={styles.container}>
          {/* Logo */}
          <Image source={require('@/assets/images/logo.png')} style={styles.logo} />

          {/* Welcome Text */}
          <ThemedText type="title" style={styles.title}>Welcome to Med Bridge Afrik</ThemedText>
          <ThemedText style={styles.subtitle}>Affordable, Accessible Healthcare — Anywhere, Anytime.</ThemedText>

          {/* Services Quick Actions */}
          <View style={styles.quickActionsContainer}>
            <FeatureButton title="Book Consultation" onPress={() => router.push('/')} icon="calendar-alt" />
            <FeatureButton title="Video Call" onPress={() => router.push('/')} icon="video" />
            <FeatureButton title="Test Results" onPress={() => router.push('/')} icon="file-upload" />
            <FeatureButton title="Prescriptions" onPress={() => router.push('/')} icon="file-medical" />
          </View>

          {/* How it Works */}
          <ThemedText type="subtitle" style={styles.sectionTitle}>How It Works</ThemedText>
          <ThemedText style={styles.description}>Getting quality healthcare online is simple with our streamlined process. Follow these easy steps to connect with top doctors.</ThemedText>

          <View style={styles.stepsSection}>
            {howItWorksSteps.map((step, index) => (
              <View key={index} style={styles.stepCard}>
                <View style={styles.stepIcon}>{step.icon}</View>
                <View style={styles.stepContent}>
                  <ThemedText type="defaultSemiBold" style={styles.stepTitle}>
                    STEP 0{index + 1}: {step.title}
                  </ThemedText>
                  <ThemedText style={styles.stepDescription}>{step.description}</ThemedText>
                </View>
              </View>
            ))}
          </View>

          {/* Call to Action */}
          <View style={styles.ctaSection}>
            <ThemedText type="title" style={styles.ctaText}>Get Started Today</ThemedText>
            <ThemedText style={styles.ctaSubtext}>Join thousands of patients and doctors already using Med Bridge Afrik</ThemedText>
          </View>
        </ThemedView>
      </ScrollView>
    </ParallaxScrollView>
  );
}

function FeatureButton({ title, onPress, icon }) {
  return (
    <TouchableOpacity style={styles.featureButton} onPress={onPress}>
      <FontAwesome5 name={icon} size={20} color="white" style={{ marginBottom: 4 }} />
      <ThemedText type="defaultSemiBold" style={styles.featureText}>{title}</ThemedText>
    </TouchableOpacity>
  );
}

const howItWorksSteps = [
  {
    title: 'Sign Up',
    description: 'Create your account as a patient or healthcare provider with secure verification.',
    icon: <MaterialIcons name="person-add" size={28} color="#1D4ED8" />,
  },
  {
    title: 'Find Your Doctor',
    description: 'Browse verified doctors by specialty, availability, and patient ratings.',
    icon: <Ionicons name="search-circle" size={28} color="#1D4ED8" />,
  },
  {
    title: 'Book Appointment',
    description: 'Schedule your consultation at a time that works best for you.',
    icon: <FontAwesome5 name="calendar-check" size={28} color="#1D4ED8" />,
  },
  {
    title: 'Meet Virtually',
    description: 'Join secure video consultations from anywhere with internet access.',
    icon: <Entypo name="video" size={28} color="#1D4ED8" />,
  },
  {
    title: 'Get Treatment',
    description: 'Receive prescriptions, treatment plans, and follow-up care digitally.',
    icon: <FontAwesome5 name="notes-medical" size={28} color="#1D4ED8" />,
  },
];

const styles = StyleSheet.create({
  container: {
    padding: 16,
    backgroundColor: '#F8FAFC',
  },
  headerImage: {
    width: '100%',
    height: 250,
    resizeMode: 'cover',
  },
  logo: {
    width: 70,
    height: 70,
    alignSelf: 'center',
    marginBottom: 10,
  },
  title: {
    fontSize: 24,
    textAlign: 'center',
    color: '#1E3A8A',
  },
  subtitle: {
    fontSize: 16,
    textAlign: 'center',
    color: '#64748B',
  },
  quickActionsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    gap: 12,
    marginTop: 20,
  },
  featureButton: {
    backgroundColor: '#2563EB',
    paddingVertical: 14,
    paddingHorizontal: 12,
    borderRadius: 16,
    width: '48%',
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 2,
  },
  featureText: {
    color: 'white',
    fontSize: 14,
    textAlign: 'center',
  },
  sectionTitle: {
    marginTop: 28,
    fontSize: 20,
    color: '#1D4ED8',
  },
  description: {
    fontSize: 14,
    color: '#475569',
    marginTop: 6,
  },
  stepsSection: {
    marginTop: 16,
  },
  stepCard: {
    flexDirection: 'row',
    backgroundColor: '#F0F9FF',
    padding: 14,
    borderRadius: 12,
    marginBottom: 12,
    alignItems: 'center',
  },
  stepIcon: {
    backgroundColor: '#DBEAFE',
    padding: 10,
    borderRadius: 50,
    marginRight: 12,
  },
  stepContent: {
    flex: 1,
  },
  stepTitle: {
    fontSize: 16,
    color: '#1E40AF',
  },
  stepDescription: {
    fontSize: 13,
    color: '#475569',
  },
  ctaSection: {
    marginTop: 28,
    alignItems: 'center',
    backgroundColor: '#EFF6FF',
    padding: 18,
    borderRadius: 12,
  },
  ctaText: {
    fontSize: 18,
    color: '#1E3A8A',
  },
  ctaSubtext: {
    fontSize: 14,
    textAlign: 'center',
    color: '#64748B',
    marginTop: 4,
  },
});
