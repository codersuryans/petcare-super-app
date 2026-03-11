import React, { useContext } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Image } from 'react-native';
import { AuthContext } from '../context/AuthContext';

export default function HomeScreen({ navigation }) {
  const { userInfo } = useContext(AuthContext);

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <View>
          <Text style={styles.greeting}>Hello, {userInfo?.name?.split(' ')[0] || 'Friend'} 👋</Text>
          <Text style={styles.subGreeting}>How is your pet doing today?</Text>
        </View>
        <Image 
          source={{ uri: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop' }} 
          style={styles.avatar} 
        />
      </View>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>Upcoming Vaccination</Text>
        <Text style={styles.cardSubtitle}>Rabies Shot - Tomorrow 10:00 AM</Text>
        <TouchableOpacity style={styles.btnPrimary}>
          <Text style={styles.btnText}>View Details</Text>
        </TouchableOpacity>
      </View>

      <Text style={styles.sectionTitle}>Quick Actions</Text>
      <View style={styles.actionGrid}>
        <TouchableOpacity style={styles.actionCard} onPress={() => navigation.navigate('Appointments')}>
          <Text style={styles.actionEmoji}>🩺</Text>
          <Text style={styles.actionText}>Book Vet</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.actionCard} onPress={() => navigation.navigate('Chatbot')}>
          <Text style={styles.actionEmoji}>🤖</Text>
          <Text style={styles.actionText}>AI Assistant</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.actionCard}>
          <Text style={styles.actionEmoji}>🐾</Text>
          <Text style={styles.actionText}>Community</Text>
        </TouchableOpacity>
        <TouchableOpacity style={[styles.actionCard, { backgroundColor: '#fee2e2' }]}>
          <Text style={styles.actionEmoji}>🚨</Text>
          <Text style={[styles.actionText, { color: '#dc2626' }]}>SOS Vet</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f8fafc' },
  header: { flexDirection: 'row', justifyContent: 'space-between', padding: 24, paddingTop: 60, backgroundColor: '#fff' },
  greeting: { fontSize: 24, fontWeight: 'bold', color: '#1e293b' },
  subGreeting: { fontSize: 16, color: '#64748b', marginTop: 4 },
  avatar: { width: 50, height: 50, borderRadius: 25 },
  card: { backgroundColor: '#22c55e', margin: 20, padding: 24, borderRadius: 24, shadowColor: '#22c55e', shadowOffset: { width: 0, height: 10 }, shadowOpacity: 0.3, shadowRadius: 20 },
  cardTitle: { color: '#fff', fontSize: 18, fontWeight: 'bold' },
  cardSubtitle: { color: '#f0fdf4', fontSize: 14, marginTop: 8 },
  btnPrimary: { backgroundColor: '#fff', paddingVertical: 10, paddingHorizontal: 20, borderRadius: 12, alignSelf: 'flex-start', marginTop: 16 },
  btnText: { color: '#16a34a', fontWeight: 'bold' },
  sectionTitle: { paddingHorizontal: 24, fontSize: 18, fontWeight: 'bold', color: '#1e293b', marginBottom: 12 },
  actionGrid: { flexDirection: 'row', flexWrap: 'wrap', paddingHorizontal: 16 },
  actionCard: { width: '45%', backgroundColor: '#fff', padding: 20, margin: '2.5%', borderRadius: 20, alignItems: 'center', shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.05, shadowRadius: 10 },
  actionEmoji: { fontSize: 32, marginBottom: 10 },
  actionText: { fontSize: 14, fontWeight: '600', color: '#334155' }
});
