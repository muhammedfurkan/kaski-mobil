import React from 'react';
import { StyleSheet, View, Text, SafeAreaView, ScrollView, TouchableOpacity, StatusBar, useColorScheme } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import Colors from '@/constants/Colors';

const FILTERS = ['Tümü', 'Devam Eden', 'İncelenen', 'Tamamlanan'];

const reports = [
  { id: '1', title: 'Su Borusu Patlağı', code: '#KSK-2023-001', status: 'İncelemede', date: '12 Ekim 2023 • 14:30', location: 'Hayrullah Mah. Azerbaycan Bulvarı No:12 D:4, Kahramanmaraş', icon: 'water-drop', statusColor: 'orange' },
  { id: '2', title: 'Kanalizasyon Tıkanıklığı', code: '#KSK-2023-005', status: 'Tamamlandı', date: '05 Eylül 2023 • 09:15', location: 'Binevler Mah. 22005. Sokak Park Yanı, Kahramanmaraş', icon: 'plumbing', statusColor: 'green' },
  { id: '3', title: 'Kaçak Su Kullanımı', code: '#KSK-2023-012', status: 'Beklemede', date: '01 Eylül 2023 • 11:00', location: 'Yusuflar Mah. Şekerdere Cad. No:5, Kahramanmaraş', icon: 'warning', statusColor: 'blue' },
  { id: '4', title: 'Su Kesintisi', code: '#KSK-2023-002', status: 'Tamamlandı', date: '20 Ağustos 2023 • 08:00', location: 'Karamanlı Mah. Şehit Abdullah Sokak, Kahramanmaraş', icon: 'water', statusColor: 'green' },
];

const statusColors = {
    orange: { light: '#ffedd5', dark: '#7c2d12', text: '#c2410c'},
    green: { light: '#dcfce7', dark: '#14532d', text: '#15803d'},
    blue: { light: '#dbeafe', dark: '#1e3a8a', text: '#1d4ed8'},
}

const StatusBadge = ({ status, color, theme }) => (
  <View style={[styles.badge, { backgroundColor: statusColors[color][theme] }]}>
    <Text style={[styles.badgeText, { color: statusColors[color].text }]}>{status}</Text>
  </View>
);

const ReportItem = ({ item, theme }) => (
  <View style={[styles.reportItem, { backgroundColor: Colors[theme].card, borderColor: Colors[theme].border }]}>
    <View style={styles.reportHeader}>
      <View style={{ flexDirection: 'row', alignItems: 'center', flex: 1 }}>
        <View style={[styles.iconContainer, { backgroundColor: `${Colors.light.tint}1A` }]}>
          <MaterialIcons name={item.icon} size={24} color={Colors.light.tint} />
        </View>
        <View>
          <Text style={[styles.reportTitle, { color: Colors[theme].text }]}>{item.title}</Text>
          <Text style={[styles.reportCode, { color: Colors[theme].icon }]}>{item.code}</Text>
        </View>
      </View>
      <StatusBadge status={item.status} color={item.statusColor} theme={theme} />
    </View>
    <View style={[styles.reportDetails, { borderColor: Colors[theme].border }]}>
      <View style={styles.detailRow}>
        <MaterialIcons name="calendar-today" size={16} color={Colors[theme].icon} />
        <Text style={[styles.detailText, { color: Colors[theme].icon }]}>{item.date}</Text>
      </View>
      <View style={styles.detailRow}>
        <MaterialIcons name="location-on" size={16} color={Colors[theme].icon} />
        <Text style={[styles.detailText, { color: Colors[theme].icon }]}>{item.location}</Text>
      </View>
    </View>
  </View>
);

export default function MyReportsScreen() {
  const [activeFilter, setActiveFilter] = React.useState('Tümü');
  const router = useRouter();
  const colorScheme = useColorScheme();
  const theme = colorScheme === 'dark' ? 'dark' : 'light';

  return (
    <SafeAreaView style={[styles.safeArea, { backgroundColor: Colors[theme].background }]}>
      <StatusBar barStyle={colorScheme === 'dark' ? "light-content" : "dark-content"} />
      <View style={[styles.header, { backgroundColor: Colors[theme].card, borderColor: Colors[theme].border }]}>
        <TouchableOpacity style={styles.headerButton} onPress={() => router.back()}>
          <MaterialIcons name="arrow-back" size={24} color={Colors[theme].text} />
        </TouchableOpacity>
        <Text style={[styles.headerTitle, { color: Colors[theme].text }]}>İhbarlarım</Text>
        <View style={styles.headerButton} />
      </View>

      <View style={[styles.filterContainer, { backgroundColor: Colors[theme].card, borderColor: Colors[theme].border }]}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          {FILTERS.map(filter => (
            <TouchableOpacity
              key={filter}
              style={[styles.filterChip, { backgroundColor: Colors[theme].card, borderColor: Colors[theme].border }, activeFilter === filter && styles.activeFilterChip]}
              onPress={() => setActiveFilter(filter)}
            >
              <Text style={[styles.filterText, { color: Colors[theme].icon }, activeFilter === filter && styles.activeFilterText]}>{filter}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      <ScrollView contentContainerStyle={styles.listContainer}>
        {reports.map(report => <ReportItem key={report.id} item={report} theme={theme} />)}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1 },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 16, height: 56, borderBottomWidth: 1 },
  headerButton: { width: 40, height: 40, justifyContent: 'center', alignItems: 'center' },
  headerTitle: { fontSize: 18, fontWeight: 'bold' },
  filterContainer: { paddingVertical: 12, paddingHorizontal: 16, borderBottomWidth: 1 },
  filterChip: { height: 36, justifyContent: 'center', alignItems: 'center', paddingHorizontal: 20, borderRadius: 18, borderWidth: 1, marginRight: 12 },
  activeFilterChip: { backgroundColor: Colors.light.tint, borderColor: Colors.light.tint },
  filterText: { fontSize: 14, fontWeight: '500' },
  activeFilterText: { color: 'white' },
  listContainer: { padding: 16 },
  reportItem: { borderRadius: 12, padding: 16, marginBottom: 16, shadowColor: '#000', shadowOffset: { width: 0, height: 1}, shadowOpacity: 0.05, shadowRadius: 2, elevation: 2, borderWidth: 1 },
  reportHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 12 },
  iconContainer: { width: 48, height: 48, borderRadius: 12, justifyContent: 'center', alignItems: 'center', marginRight: 12 },
  reportTitle: { fontSize: 16, fontWeight: 'bold', marginBottom: 4 },
  reportCode: { fontSize: 12 },
  badge: { paddingHorizontal: 10, paddingVertical: 4, borderRadius: 8 },
  badgeText: { fontSize: 12, fontWeight: '600' },
  reportDetails: { paddingLeft: 60, borderTopWidth: 1, paddingTop: 12 },
  detailRow: { flexDirection: 'row', alignItems: 'flex-start', marginBottom: 8 },
  detailText: { marginLeft: 8, fontSize: 14, lineHeight: 20 },
});
