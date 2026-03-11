import React from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity } from 'react-native';

const appointments = [
  { id: '1', vet: 'Dr. Sarah Wilson', clinic: 'Paws & Claws Care', date: 'Tomorrow, 10:00 AM', status: 'Confirmed', reason: 'Rabies Vaccination' },
  { id: '2', vet: 'Dr. Mike Johnson', clinic: 'City Pet Hospital', date: 'Oct 15, 02:30 PM', status: 'Pending', reason: 'General Checkup' },
];

export default function AppointmentsScreen() {
  const renderItem = ({ item }) => (
    <View style={styles.card}>
      <View style={styles.cardTop}>
        <Text style={styles.date}>{item.date}</Text>
        <Text style={[styles.status, item.status === 'Confirmed' ? styles.statusConfirmed : styles.statusPending]}>{item.status}</Text>
      </View>
      <Text style={styles.vetName}>{item.vet}</Text>
      <Text style={styles.clinic}>{item.clinic}</Text>
      <View style={styles.reasonBox}>
        <Text style={styles.reasonText}>For: {item.reason}</Text>
      </View>
      <View style={styles.actionRow}>
        <TouchableOpacity style={styles.btnReschedule}><Text style={styles.btnTextOutline}>Reschedule</Text></TouchableOpacity>
        <TouchableOpacity style={styles.btnCancel}><Text style={styles.btnTextOutlineRed}>Cancel</Text></TouchableOpacity>
      </View>
    </View>
  );

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>My Appointments 🩺</Text>
      </View>
      <FlatList 
        data={appointments}
        keyExtractor={item => item.id}
        renderItem={renderItem}
        contentContainerStyle={{ padding: 16 }}
      />
      <TouchableOpacity style={styles.fab}>
        <Text style={styles.fabIcon}>+</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f1f5f9' },
  header: { paddingTop: 60, paddingBottom: 20, backgroundColor: '#fff', alignItems: 'center', shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.05, shadowRadius: 5 },
  headerTitle: { fontSize: 20, fontWeight: 'bold', color: '#1e293b' },
  card: { backgroundColor: '#fff', borderRadius: 16, padding: 20, marginBottom: 16, shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.05, shadowRadius: 10 },
  cardTop: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 12 },
  date: { fontSize: 15, fontWeight: 'bold', color: '#22c55e' },
  status: { fontSize: 12, fontWeight: 'bold', paddingHorizontal: 8, paddingVertical: 4, borderRadius: 12 },
  statusConfirmed: { backgroundColor: '#dcfce7', color: '#16a34a' },
  statusPending: { backgroundColor: '#ffedd5', color: '#ea580c' },
  vetName: { fontSize: 18, fontWeight: 'bold', color: '#1e293b' },
  clinic: { fontSize: 14, color: '#64748b', marginTop: 4 },
  reasonBox: { backgroundColor: '#f8fafc', padding: 12, borderRadius: 8, marginTop: 12 },
  reasonText: { color: '#475569', fontSize: 14 },
  actionRow: { flexDirection: 'row', marginTop: 16, gap: 12 },
  btnReschedule: { flex: 1, paddingVertical: 10, borderRadius: 10, borderWidth: 1, borderColor: '#cbd5e1', alignItems: 'center' },
  btnCancel: { flex: 1, paddingVertical: 10, borderRadius: 10, borderWidth: 1, borderColor: '#fecaca', alignItems: 'center' },
  btnTextOutline: { color: '#475569', fontWeight: '600' },
  btnTextOutlineRed: { color: '#dc2626', fontWeight: '600' },
  fab: { position: 'absolute', bottom: 24, right: 24, width: 60, height: 60, borderRadius: 30, backgroundColor: '#22c55e', alignItems: 'center', justifyContent: 'center', shadowColor: '#22c55e', shadowOffset: { width: 0, height: 8 }, shadowOpacity: 0.4, shadowRadius: 10 },
  fabIcon: { color: '#fff', fontSize: 32, fontWeight: '300', marginTop: -4 }
});
