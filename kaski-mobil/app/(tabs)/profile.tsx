import React from 'react';
import { StyleSheet, View, Text, SafeAreaView, ScrollView, TouchableOpacity, Image, StatusBar, Switch, useColorScheme } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import Colors from '@/constants/Colors';

const ProfileSection = ({ title, children, theme }) => (
  <View style={styles.section}>
    <Text style={[styles.sectionTitle, { color: Colors[theme].icon }]}>{title}</Text>
    <View style={[styles.sectionContainer, { backgroundColor: Colors[theme].card, borderColor: Colors[theme].border }]}>{children}</View>
  </View>
);

const ProfileItem = ({ icon, label, value, onPress, iconBgColor, iconColor, theme }) => (
  <TouchableOpacity onPress={onPress} style={[styles.item, { borderBottomColor: Colors[theme].border }]}>
    <View style={{ flexDirection: 'row', alignItems: 'center' }}>
      <View style={[styles.itemIconContainer, { backgroundColor: iconBgColor }]}>
        <MaterialIcons name={icon} size={20} color={iconColor} />
      </View>
      <Text style={[styles.itemLabel, { color: Colors[theme].text }]}>{label}</Text>
    </View>
    {value ? (
      <View style={{ flexDirection: 'row', alignItems: 'center' }}>
        <Text style={[styles.itemValue, { color: Colors[theme].icon }]}>{value}</Text>
        <MaterialIcons name="chevron-right" size={20} color={Colors[theme].icon} />
      </View>
    ) : <MaterialIcons name="chevron-right" size={20} color={Colors[theme].icon} />}
  </TouchableOpacity>
);

const ToggleItem = ({ icon, label, value, onValueChange, iconBgColor, iconColor, theme }) => (
  <View style={[styles.item, { paddingVertical: 12, borderBottomColor: Colors[theme].border }]}>
    <View style={{ flexDirection: 'row', alignItems: 'center' }}>
      <View style={[styles.itemIconContainer, { backgroundColor: iconBgColor }]}>
        <MaterialIcons name={icon} size={20} color={iconColor} />
      </View>
      <Text style={[styles.itemLabel, { color: Colors[theme].text }]}>{label}</Text>
    </View>
    <Switch
      trackColor={{ false: Colors[theme].border, true: Colors.light.tint }}
      thumbColor={'white'}
      ios_backgroundColor={Colors[theme].border}
      onValueChange={onValueChange}
      value={value}
    />
  </View>
);


export default function ProfileScreen() {
    const [notificationsEnabled, setNotificationsEnabled] = React.useState(true);
    const [smsEnabled, setSmsEnabled] = React.useState(false);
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
        <Text style={[styles.headerTitle, { color: Colors[theme].text }]}>Profilim</Text>
        <TouchableOpacity style={[styles.headerButton, {width: 'auto'}]}>
            <Text style={styles.headerActionText}>Kaydet</Text>
        </TouchableOpacity>
      </View>

      <ScrollView>
        <View style={[styles.profileHeader, { backgroundColor: Colors[theme].card, borderColor: Colors[theme].border }]}>
          <View style={styles.avatarContainer}>
            <Image
              source={{ uri: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDrd-XIj07dC1inUpOrRoqn2KZh9e8gXsvUUiEgOtU6S-WWkSY0YtQMciwWlXQH0rA34--LhYIa9U5wM7ngRL4lvcoox0qlzyJ4FJ5RLjDRTSGFCulnuMQhbVFym6y41eCsFkgqG83ZECjRCg63SSF7YVf41vY_JgAXRvJ-_VW1bBeuhNPpGuV3DLGpdeAHMymv_h1EpqTXnplA3VGTSF03LBrHdieQJArN783c2Oh25E7VeF2IhUcUJSC2ODLh5dpiI4qsF2DbqLE' }}
              style={[styles.avatar, { borderColor: Colors[theme].card }]}
            />
            <TouchableOpacity style={[styles.cameraButton, { borderColor: Colors[theme].card }]}>
                <MaterialIcons name="photo-camera" size={18} color="white" />
            </TouchableOpacity>
          </View>
          <Text style={[styles.profileName, { color: Colors[theme].text }]}>Ahmet Yılmaz</Text>
          <Text style={[styles.profileId, { color: Colors[theme].icon }]}>KASKİ Abone No: 12345678</Text>
        </View>

        <ProfileSection title="Kişisel Bilgiler" theme={theme}>
            <ProfileItem icon="person" label="Ad Soyad" value="Ahmet Yılmaz" iconBgColor={`${Colors.light.tint}20`} iconColor={Colors.light.tint} theme={theme} />
            <ProfileItem icon="call" label="Telefon" value="0555 123 45 67" iconBgColor={`${Colors.light.tint}20`} iconColor={Colors.light.tint} theme={theme} />
            <ProfileItem icon="mail" label="E-posta" value="ahmet.yilmaz@gmail.com" iconBgColor={`${Colors.light.tint}20`} iconColor={Colors.light.tint} theme={theme} />
        </ProfileSection>

        <ProfileSection title="Uygulama Ayarları" theme={theme}>
            <ToggleItem icon="notifications" label="Bildirimler" value={notificationsEnabled} onValueChange={setNotificationsEnabled} iconBgColor={'#fff7ed'} iconColor={'#f97316'} theme={theme} />
            <ToggleItem icon="sms" label="SMS Bilgilendirme" value={smsEnabled} onValueChange={setSmsEnabled} iconBgColor={'#f0fdf4'} iconColor={'#22c55e'} theme={theme} />
            <ProfileItem icon="language" label="Dil Seçeneği" value="Türkçe" iconBgColor={'#f5f3ff'} iconColor={'#8b5cf6'} theme={theme} />
        </ProfileSection>

        <ProfileSection title="Destek ve Diğer" theme={theme}>
            <ProfileItem icon="help" label="Yardım Merkezi" iconBgColor={Colors[theme].background} iconColor={Colors[theme].icon} theme={theme} />
            <ProfileItem icon="lock" label="Gizlilik Politikası" iconBgColor={Colors[theme].background} iconColor={Colors[theme].icon} theme={theme} />
        </ProfileSection>

        <View style={styles.logoutContainer}>
            <TouchableOpacity style={[styles.logoutButton, { backgroundColor: Colors[theme].card, borderColor: Colors[theme].border }]}>
                <MaterialIcons name="logout" size={20} color={Colors.light.danger} />
                <Text style={styles.logoutButtonText}>Çıkış Yap</Text>
            </TouchableOpacity>
        </View>
        <TouchableOpacity style={styles.deleteAccountButton}>
            <Text style={[styles.deleteAccountText, { color: Colors[theme].icon }]}>Hesabımı Sil</Text>
        </TouchableOpacity>

        <View style={{height: 50}}/>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1 },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 16, height: 56, borderBottomWidth: 1 },
  headerButton: { width: 40, height: 40, justifyContent: 'center', alignItems: 'center' },
  headerTitle: { fontSize: 18, fontWeight: 'bold' },
  headerActionText: { color: Colors.light.tint, fontSize: 16, fontWeight: 'bold' },
  profileHeader: { alignItems: 'center', paddingVertical: 32, borderBottomWidth: 1, marginBottom: 16 },
  avatarContainer: { position: 'relative' },
  avatar: { width: 112, height: 112, borderRadius: 56, borderWidth: 4 },
  cameraButton: { position: 'absolute', bottom: 4, right: 4, backgroundColor: Colors.light.tint, padding: 8, borderRadius: 16, borderWidth: 2 },
  profileName: { marginTop: 16, fontSize: 20, fontWeight: 'bold' },
  profileId: { marginTop: 4, fontSize: 14 },
  section: { paddingHorizontal: 16, marginBottom: 24 },
  sectionTitle: { fontSize: 12, fontWeight: 'bold', textTransform: 'uppercase', marginBottom: 12, paddingHorizontal: 8 },
  sectionContainer: { borderRadius: 12, overflow: 'hidden', borderWidth: 1 },
  item: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 16, height: 56, borderBottomWidth: 1 },
  itemIconContainer: { width: 36, height: 36, borderRadius: 18, justifyContent: 'center', alignItems: 'center', marginRight: 16 },
  itemLabel: { fontSize: 14, fontWeight: '500' },
  itemValue: { fontSize: 14, marginRight: 4 },
  logoutContainer: { marginHorizontal: 16, marginTop: 16 },
  logoutButton: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', height: 56, borderRadius: 12, borderWidth: 1 },
  logoutButtonText: { color: Colors.light.danger, fontSize: 16, fontWeight: '500', marginLeft: 8 },
  deleteAccountButton: { marginTop: 24, alignItems: 'center' },
  deleteAccountText: { fontSize: 12, textDecorationLine: 'underline' }
});
