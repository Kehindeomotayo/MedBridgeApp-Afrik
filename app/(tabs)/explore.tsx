import { Image } from 'expo-image';
import { StyleSheet, View, ScrollView } from 'react-native';
import { FontAwesome5, MaterialIcons, Ionicons, Entypo } from '@expo/vector-icons';

import ParallaxScrollView from '@/components/ParallaxScrollView';
import { ThemedText } from '@/components/ThemedText';
import { ThemedView } from '@/components/ThemedView';

export default function ServicesScreen() {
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
          <ThemedText type="title" style={styles.title}>Explore Our Services</ThemedText>
          <ThemedText style={styles.subtitle}>
            Quality healthcare from your phone — fast, safe, and reliable.
          </ThemedText>
        </ThemedView>

        <View style={styles.grid}>
          {services.map((service, index) => (
            <View key={index} style={styles.card}>
              <View style={styles.icon}>{service.icon}</View>
              <ThemedText type="defaultSemiBold" style={styles.cardTitle}>{service.title}</ThemedText>
              <ThemedText style={styles.cardDesc}>{service.description}</ThemedText>
            </View>
          ))}
        </View>

        <View style={styles.ctaSection}>
          <ThemedText type="title" style={styles.ctaText}>Need More?</ThemedText>
          <ThemedText style={styles.ctaSubtext}>
            Visit <ThemedText type="link">medbridgeafrik.com/services</ThemedText> for the latest updates.
          </ThemedText>
        </View>
      </ScrollView>
    </ParallaxScrollView>
  );
}

const services = [
  {
    title: 'Primary Care',
    description: 'General consultations, diagnosis, and treatment by licensed doctors.',
    icon: <FontAwesome5 name="user-md" size={28} color="#1E3A8A" />,
  },
  {
    title: 'Telemedicine',
    description: 'Virtual consultations via video—secure and convenient.',
    icon: <Entypo name="video" size={28} color="#1E3A8A" />,
  },
  {
    title: 'Lab Testing',
    description: 'Request lab tests and get results online via partner labs.',
    icon: <MaterialIcons name="science" size={28} color="#1E3A8A" />,
  },
  {
    title: 'Specialist Referrals',
    description: 'Get referred to specialists or hospitals seamlessly.',
    icon: <Ionicons name="people-circle" size={28} color="#1E3A8A" />,
  },
  {
    title: 'E-Prescriptions',
    description: 'Receive prescriptions online and get meds delivered.',
    icon: <FontAwesome5 name="prescription-bottle" size={28} color="#1E3A8A" />,
  },
  {
    title: 'Mental Health',
    description: 'Talk to licensed therapists and counselors privately.',
    icon: <Ionicons name="heart-circle" size={28} color="#1E3A8A" />,
  },
  {
    title: 'Mobile Callouts',
    description: 'Get care at home or office in supported cities.',
    icon: <FontAwesome5 name="truck-medical" size={28} color="#1E3A8A" />,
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
  title: {
    fontSize: 22,
    color: '#1E3A8A',
    textAlign: 'center',
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 14,
    textAlign: 'center',
    color: '#64748B',
    marginBottom: 20,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    gap: 12,
  },
  card: {
    width: '48%',
    backgroundColor: '#F0F9FF',
    padding: 14,
    borderRadius: 12,
    marginBottom: 12,
    elevation: 2,
  },
  icon: {
    backgroundColor: '#DBEAFE',
    padding: 10,
    borderRadius: 50,
    alignSelf: 'flex-start',
    marginBottom: 8,
  },
  cardTitle: {
    fontSize: 16,
    color: '#1D4ED8',
    marginBottom: 4,
  },
  cardDesc: {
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
