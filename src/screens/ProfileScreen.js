import React, { useContext } from 'react';
import { View, Text, StyleSheet, Image, ScrollView, TouchableOpacity } from 'react-native';
import { AuthContext } from '../context/AuthContext';

export default function ProfileScreen() {
  const { logout, userInfo } = useContext(AuthContext);

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Image 
          source={{ uri: 'https://images.unsplash.com/photo-1552053831-71594a27632d?w=400&h=400&fit=crop' }} 
          style={styles.petImage} 
        />
        <View style={styles.petInfo}>
          <Text style={styles.petName}>{userInfo?.name || 'Pet Owner'}</Text>
          <Text style={styles.petBreed}>Golden Retriever • 2 yrs old</Text>
        </View>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Medical Info</Text>
        <View style={styles.card}>
          <View style={styles.row}>
            <Text style={styles.label}>Weight</Text>
            <Text style={styles.value}>32 kg</Text>
          </View>
          <View style={styles.divider} />
          <View style={styles.row}>
            <Text style={styles.label}>Microchip ID</Text>
            <Text style={styles.value}>#98237498237</Text>
          </View>
        </View>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Vaccination History</Text>
        <View style={styles.card}>
          <View style={styles.vaccineRow}>
            <View>
              <Text style={styles.vaccineName}>Rabies</Text>
              <Text style={styles.vaccineDate}>Last: Jan 15, 2026</Text>
            </View>
            <Text style={styles.statusValid}>Valid</Text>
          </View>
          <View style={styles.divider} />
          <View style={styles.vaccineRow}>
            <View>
              <Text style={styles.vaccineName}>Bordetella</Text>
              <Text style={styles.vaccineDate}>Due: Oct 10, 2026</Text>
            </View>
            <Text style={styles.statusDue}>Upcoming</Text>
          </View>
        </View>
      </View>

      <TouchableOpacity style={styles.btnSecondary}>
        <Text style={styles.btnText}>Edit Pet Profile</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.btnLogout} onPress={logout}>
        <Text style={styles.btnLogoutText}>Log Out</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f8fafc' },
  header: { backgroundColor: '#fff', alignItems: 'center', paddingTop: 60, paddingBottom: 24, borderBottomWidth: 1, borderBottomColor: '#f1f5f9' },
  petImage: { width: 120, height: 120, borderRadius: 60, borderWidth: 4, borderColor: '#ecfdf5' },
  petInfo: { alignItems: 'center', marginTop: 16 },
  petName: { fontSize: 24, fontWeight: 'bold', color: '#1e293b' },
  petBreed: { fontSize: 16, color: '#64748b', marginTop: 4 },
  section: { padding: 20 },
  sectionTitle: { fontSize: 18, fontWeight: 'bold', color: '#1e293b', marginBottom: 16 },
  card: { backgroundColor: '#fff', borderRadius: 16, padding: 16, borderWidth: 1, borderColor: '#f1f5f9' },
  row: { flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 8 },
  label: { fontSize: 16, color: '#64748b' },
  value: { fontSize: 16, fontWeight: '600', color: '#334155' },
  divider: { height: 1, backgroundColor: '#f1f5f9', marginVertical: 8 },
  vaccineRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingVertical: 8 },
  vaccineName: { fontSize: 16, fontWeight: '600', color: '#334155' },
  vaccineDate: { fontSize: 14, color: '#64748b', marginTop: 4 },
  statusValid: { backgroundColor: '#dcfce7', color: '#16a34a', paddingHorizontal: 8, paddingVertical: 4, borderRadius: 12, fontSize: 12, fontWeight: 'bold' },
  statusDue: { backgroundColor: '#ffedd5', color: '#ea580c', paddingHorizontal: 8, paddingVertical: 4, borderRadius: 12, fontSize: 12, fontWeight: 'bold' },
  btnSecondary: { backgroundColor: '#f1f5f9', marginHorizontal: 20, marginBottom: 16, paddingVertical: 14, borderRadius: 12, alignItems: 'center' },
  btnText: { color: '#475569', fontSize: 16, fontWeight: 'bold' },
  btnLogout: { backgroundColor: '#fee2e2', marginHorizontal: 20, marginBottom: 40, paddingVertical: 14, borderRadius: 12, alignItems: 'center' },
  btnLogoutText: { color: '#ef4444', fontSize: 16, fontWeight: 'bold' }
});
