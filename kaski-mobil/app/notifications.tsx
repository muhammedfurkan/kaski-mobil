import React from 'react';
import { StyleSheet, View, Text, SafeAreaView, ScrollView, TouchableOpacity, StatusBar, useColorScheme } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import Colors from '@/constants/Colors';

const FILTERS = ['Tümü', 'Duyurular', 'İhbarlar', 'Faturalar'];

const notifications = {
  "Bugün": [
    { id: '1', type: 'Arıza Kaydı', icon: 'build', color: Colors.light.tint, title: 'Arıza Kaydınız Alındı', description: 'Onikişubat ilçesindeki su arızası ihbarınız işleme alınmıştır. Ekiplerimiz en kısa sürede bölgeye intikal edecektir.', time: '10 dk önce', unread: true },
    { id: '2', type: 'Duyuru', icon: 'campaign', color: 'orange', title: 'Planlı Su Kesintisi', description: 'Dulkadiroğlu mahallesinde bakım çalışması nedeniyle 14:00 - 16:00 arası su kesintisi yaşanacaktır.', time: '2 saat önce' }
  ],
  "Dün": [
    { id: '3', type: 'Fatura', icon: 'receipt-long', color: 'green', title: 'Fatura Ödeme Hatırlatması', description: 'Son ödeme tarihi yaklaşan 1 adet faturanız bulunmaktadır. Gecikme zammı uygulanmaması için ödemenizi yapınız.', time: 'Dün, 09:30' },
    { id: '4', type: 'Arıza Çözüldü', icon: 'check-circle', color: 'gray', title: 'Arıza Giderildi', description: 'Bildirdiğiniz 10293 nolu sokak aydınlatma arızası ekiplerimizce giderilmiştir. İlginiz için teşekkür ederiz.', time: 'Dün, 14:15' }
  ],
  "Geçen Hafta": [
    { id: '5', type: 'Uygulama', icon: 'info', color: 'purple', title: 'Mobil Uygulama Güncellemesi', description: 'Daha iyi hizmet verebilmek için uygulamamızı yeniledik. Yeni özellikleri keşfetmek için tıklayın.', time: '12 Eki' }
  ]
};

const NotificationItem = ({ item, theme }) => (
  <View style={[styles.notificationItem, { backgroundColor: Colors[theme].card }]}>
    {item.unread && <View style={[styles.unreadDot, { backgroundColor: Colors.light.tint }]} />}
    <View style={[styles.iconContainer, { backgroundColor: `${item.color}20`, }]}>
      <MaterialIcons name={item.icon} size={24} color={item.color} />
    </View>
    <View style={styles.notificationContent}>
      <Text style={[styles.notificationTitle, { color: Colors[theme].text }]}>{item.title}</Text>
      <Text style={[styles.notificationDescription, { color: Colors[theme].text }]}>{item.description}</Text>
      <Text style={[styles.notificationTime, { color: Colors[theme].text }]}>{item.time}</Text>
    </View>
  </View>
);

export default function NotificationsScreen() {
  const [activeFilter, setActiveFilter] = React.useState('Tümü');
  const router = useRouter();
  const colorScheme = useColorScheme();

  const theme = colorScheme === 'dark' ? 'dark' : 'light';

  return (
    <SafeAreaView style={[styles.safeArea, { backgroundColor: Colors[theme].background }]}>
      <StatusBar barStyle={colorScheme === 'dark' ? "light-content" : "dark-content"} />
      <View style={[styles.header, { backgroundColor: Colors[theme].background, borderColor: Colors[theme].tabIconDefault }]}>
        <TouchableOpacity style={styles.backButton} onPress={() => router.back()}>
          <MaterialIcons name="arrow-back" size={24} color={Colors[theme].text} />
        </TouchableOpacity>
        <Text style={[styles.headerTitle, { color: Colors[theme].text }]}>Bildirimler</Text>
        <TouchableOpacity>
          <Text style={styles.markAllRead}>Tümünü Oku</Text>
        </TouchableOpacity>
      </View>

      <View style={[styles.filterContainer, { backgroundColor: Colors[theme].background, borderColor: Colors[theme].tabIconDefault }]}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          {FILTERS.map(filter => (
            <TouchableOpacity
              key={filter}
              style={[styles.filterChip, { backgroundColor: Colors[theme].card }, activeFilter === filter && styles.activeFilterChip]}
              onPress={() => setActiveFilter(filter)}
            >
              <Text style={[styles.filterText, { color: Colors[theme].text }, activeFilter === filter && styles.activeFilterText]}>{filter}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      <ScrollView contentContainerStyle={styles.listContainer}>
        {Object.entries(notifications).map(([date, items]) => (
          <View key={date} style={styles.dateGroup}>
            <Text style={[styles.dateHeaderText, { color: Colors[theme].text }]}>{date}</Text>
            {items.map(item => <NotificationItem key={item.id} item={item} theme={theme} />)}
          </View>
        ))}
        <View style={styles.endOfList}>
          <MaterialIcons name="check-circle" size={14} color={Colors[theme].tabIconDefault} />
          <Text style={[styles.endOfListText, { color: Colors[theme].tabIconDefault }]}>Tüm bildirimler bu kadar</Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1 },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', padding: 16, borderBottomWidth: 1 },
  backButton: { padding: 4 },
  headerTitle: { fontSize: 20, fontWeight: 'bold' },
  markAllRead: { fontSize: 14, fontWeight: 'bold', color: Colors.light.tint },
  filterContainer: { padding: 16, borderBottomWidth: 1 },
  filterChip: { height: 36, justifyContent: 'center', alignItems: 'center', paddingHorizontal: 16, borderRadius: 18, marginRight: 8 },
  activeFilterChip: { backgroundColor: Colors.light.tint },
  filterText: { fontSize: 14, fontWeight: '500' },
  activeFilterText: { color: 'white' },
  listContainer: { padding: 16 },
  dateGroup: { marginBottom: 24 },
  dateHeaderText: { fontSize: 12, fontWeight: 'bold', textTransform: 'uppercase', marginBottom: 12 },
  notificationItem: { flexDirection: 'row', alignItems: 'flex-start', padding: 16, borderRadius: 12, marginBottom: 12 },
  unreadDot: { position: 'absolute', top: 16, right: 16, width: 10, height: 10, borderRadius: 5, borderWidth: 2, borderColor: '#eff6ff' },
  iconContainer: { width: 48, height: 48, borderRadius: 24, justifyContent: 'center', alignItems: 'center', marginRight: 16 },
  notificationContent: { flex: 1 },
  notificationTitle: { fontSize: 16, fontWeight: '600', marginBottom: 4 },
  notificationDescription: { fontSize: 14, lineHeight: 20, marginBottom: 8 },
  notificationTime: { fontSize: 12 },
  endOfList: { flexDirection: 'row', justifyContent: 'center', alignItems: 'center', paddingVertical: 24, gap: 8 },
  endOfListText: { fontSize: 12, fontWeight: '500' },
});
