import React, { useState } from 'react';
import { StyleSheet, View, Text, SafeAreaView, ScrollView, TouchableOpacity, Image, TextInput, StatusBar, useColorScheme } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import Colors from '@/constants/Colors';

const faultTypes = [
  { id: '1', title: 'Su Kaçağı', description: 'Patlak, sızıntı vb.', image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDhp48CsyKtV19Gu82SQjreGseCuEwKKv_d8SO_S6cDFoYqUcYWPLX4wZXPjzKRCXzZbWHTOQJ9epaWu0M0MrgUIsd2BJ-ih2cySO1SDV5q6ca-0iHsDu8f1V3XF_7ooSObMgTYUgpSXyAw2Gl913lNslhAdKNXs1yetfezwy6bEoJeHQWyPHSVQVhM_YR2MmhQnjg3aqAuk42yUAuce9lYKSgwnemmDuWn162p1fyohRANb5EOSJXY_UOklc2OXTzFGWArNFLuJLg' },
  { id: '2', title: 'Kanalizasyon', description: 'Tıkanıklık, koku', image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBwM_f1KCbVlRWI-7TkbI4nry3yiQXf8yxJ__iQ3-2rqFzRRdaxfCkgPf_D_bJ7xXruZiIAegTXHtxfwqBbCTvqwir6asOF00S6NX5ZX7DKfDxelvOnHs89YEKJDkZbsRMZt7ElrhCtLJCGgdo-lrYPK-vbayYmAMYtDuqCQPlZm5m-KXqwxTUn-iG6iPoTQoBuK3NLOaD3wpDlSOQWGQOtzZTvUdFb0xWNa6Y7carl7kYSRpyogCrVV2TtSttBUGuszFivw1aW6F0' },
  { id: '3', title: 'Su Kesintisi', description: 'Planlı/plansız', image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDplbvm7tkKgtG-NUlFULVNqPriKkFpVInx3R_BEVAll9pDrknHarpgRTXxJeAaxHCwXclBAucs_dUhwOjStMUI0E4DYk_K0BY1wbv7PzYx5mLicy8p9Kit3gGIbteamPEi5ldKeLLs7HDLgU9Bbk4MieWfQVKA-s5kuhBfUqtKB3qTnw--APLOCOAwtZ4EgnE8gomushFmpT1tmW7SlzUw2jq5PkC7pd1N5S0HRVTOYxY0oxt3ibg4vpIXrjSvrcBGZXoBafCDYiw' },
  { id: '4', title: 'Diğer', description: 'Diğer arızalar', image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBAAMaCvOiIVK923OSm3BqPEtgtZkgLKGmAxd3ebCyqqBdPeTbYADVFprVZDlzpmwymTSMaU-WRgEMo3gtHyrve95xafDi7BjMp5iycgDmCxZ_XmyEXvlCz9BOuUFZVnDvXKbH7qN9mVp4ZmGwCa_sBVmercGwUuIBrX5KjB2BHcBWzEAAnlhS9kHlSY6EeYaYxYxnu9jK9g7TmtnKSmsamLcXeZXyYMnjcVEae3EKiyYmGHhJu620NpUM2bRqxc6x5FKcGd_I6ZrZr4' },
];

const uploadedImages = [
  { id: '1', uri: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBhYDRkrhT_OSlotfhgG3HMEAMgipk1XTNdpUoAT4sZTO9bggusVD82-ho5V69Jb51PlLiDCcGwHY3chhw-o-uZ8xJ4iXJypeSI2Q-WK1UREklBWXK3metIf6UqpmD7jiQcMWyfNmcnCmkZuC-LJzEZ3Kntfq6G4iORCCQgUsPLNOazs3PSuCsIHzYMQsA-AoZk60YnXD7HIZWMvqDQiZMiriCBXPaoppn39D2GLotyN2LJXePOLLoJzODrAczB8bbfxSRHqtNzyZI' },
];

const FaultTypeOption = ({ item, isSelected, onPress, theme }) => (
    <TouchableOpacity onPress={onPress} style={[styles.faultOption, { backgroundColor: Colors[theme].card }, isSelected && styles.faultOptionSelected]}>
        {isSelected && <View style={styles.checkIconContainer}><MaterialIcons name="check-circle" size={24} color={Colors.light.tint} /></View>}
        <Image source={{ uri: item.image }} style={styles.faultOptionImage} />
        <View style={styles.faultOptionTextContainer}>
            <Text style={[styles.faultOptionTitle, { color: Colors[theme].text }]}>{item.title}</Text>
            <Text style={[styles.faultOptionDescription, { color: Colors[theme].icon }]}>{item.description}</Text>
        </View>
    </TouchableOpacity>
);

const UploadedImage = ({ item }) => (
    <View style={styles.uploadedImageContainer}>
        <Image source={{ uri: item.uri }} style={styles.uploadedImage} />
        <TouchableOpacity style={styles.removeImageButton}>
            <MaterialIcons name="close" size={14} color="white" />
        </TouchableOpacity>
    </View>
);

export default function FaultReportScreen() {
  const [selectedFaultType, setSelectedFaultType] = useState('1');
  const router = useRouter();
  const colorScheme = useColorScheme();
  const theme = colorScheme === 'dark' ? 'dark' : 'light';

  return (
    <SafeAreaView style={[styles.safeArea, { backgroundColor: Colors[theme].background }]}>
      <StatusBar barStyle={colorScheme === 'dark' ? "light-content" : "dark-content"} />
      <View style={[styles.appBar, { backgroundColor: Colors[theme].background, borderColor: Colors[theme].border }]}>
        <TouchableOpacity onPress={() => router.back()}>
          <MaterialIcons name="arrow-back" size={24} color={Colors[theme].text} />
        </TouchableOpacity>
        <Text style={[styles.appBarTitle, { color: Colors[theme].text }]}>Arıza Bildir</Text>
        <View style={{ width: 24 }} />
      </View>

      <ScrollView contentContainerStyle={{ paddingBottom: 100 }}>
        {/* Step 1: Fault Type */}
        <View style={styles.section}>
            <Text style={[styles.sectionTitle, { color: Colors[theme].text }]}>Sorun Nedir?</Text>
            <View style={styles.faultTypeGrid}>
                {faultTypes.map(item => (
                    <FaultTypeOption
                        key={item.id}
                        item={item}
                        isSelected={selectedFaultType === item.id}
                        onPress={() => setSelectedFaultType(item.id)}
                        theme={theme}
                    />
                ))}
            </View>
        </View>

        {/* Step 2: Location */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: Colors[theme].text }]}>Konum</Text>
          <View style={[styles.locationContainer, { backgroundColor: Colors[theme].card }]}>
            <TouchableOpacity style={styles.mapPreview}>
              <Image
                style={styles.mapImage}
                source={{ uri: "https://lh3.googleusercontent.com/aida-public/AB6AXuDSPN6m2euUx7gupTvdbmKO_2gdU0jwQev1I9J0EcXXsV9C6RQirSqbJ5QpXwhWlHaJUkpT2OPTJRF8VeH1fXKCNQiLi0ZCwhJtCNRbOUYkhnUwXef4flEXeCtEnt7uZPxXn0Mk1Wv-U_-2zvheWXWVEF2EFHOrAyAwFifOpz4AaJkMYknqbtONZr5BRAzMAFyQ-Nxomh1h9Oyd30QGj9ywjbH47C3PuHfcXn47FsXU_y12GRfy6T4TbXntsadMXNK9suB_JtU_JvI" }}
              />
              <View style={styles.mapPin}>
                <MaterialIcons name="location-on" size={40} color={Colors.light.tint} />
              </View>
              <View style={[styles.myLocationButton, { backgroundColor: Colors[theme].card }]}>
                <MaterialIcons name="my-location" size={20} color={Colors.light.tint} />
              </View>
            </TouchableOpacity>
            <View style={[styles.addressInputContainer, { backgroundColor: Colors[theme].background, borderColor: Colors[theme].border }]}>
              <MaterialIcons name="search" size={20} color={Colors[theme].icon} />
              <TextInput
                placeholder="Adres ara veya tarif et..."
                style={[styles.addressInput, { color: Colors[theme].text }]}
                placeholderTextColor={Colors[theme].icon}
              />
            </View>
            <Text style={[styles.currentLocationText, { color: Colors[theme].icon }]}>Şu anki konum: İsmet Paşa Mh. Trabzon Blv. No:2</Text>
          </View>
        </View>

        {/* Step 3: Photo/Video Upload */}
        <View style={styles.section}>
            <Text style={[styles.sectionTitle, { color: Colors[theme].text }]}>Fotoğraf / Video</Text>
            <ScrollView horizontal showsHorizontalScrollIndicator={false}>
                <TouchableOpacity style={[styles.uploadButton, { backgroundColor: Colors[theme].card, borderColor: Colors[theme].border }]}>
                    <MaterialIcons name="add-a-photo" size={30} color={Colors.light.tint} />
                    <Text style={[styles.uploadButtonText, { color: Colors.light.tint }]}>Ekle</Text>
                </TouchableOpacity>
                {uploadedImages.map(item => <UploadedImage key={item.id} item={item} />)}
            </ScrollView>
        </View>

        {/* Step 4: Description */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: Colors[theme].text }]}>Açıklama</Text>
          <TextInput
            placeholder="Lütfen arıza hakkında detaylı bilgi veriniz (örn: Su caddeye taşıyor, basınç çok düşük)..."
            style={[styles.descriptionInput, { backgroundColor: Colors[theme].card, borderColor: Colors[theme].border, color: Colors[theme].text }]}
            multiline
            placeholderTextColor={Colors[theme].icon}
          />
        </View>

      </ScrollView>

      <View style={[styles.stickyFooter, { backgroundColor: Colors[theme].card, borderColor: Colors[theme].border }]}>
        <TouchableOpacity style={[styles.submitButton, { backgroundColor: Colors.light.tint }]}>
          <Text style={styles.submitButtonText}>Bildirimi Gönder</Text>
          <MaterialIcons name="send" size={20} color="white" />
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1 },
  appBar: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', padding: 16, borderBottomWidth: 1 },
  appBarTitle: { fontSize: 18, fontWeight: 'bold' },
  section: { padding: 16, paddingTop: 20 },
  sectionTitle: { fontSize: 22, fontWeight: 'bold', marginBottom: 12 },
  faultTypeGrid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between' },
  faultOption: { width: '48%', marginBottom: 16, borderRadius: 12, padding: 8, borderWidth: 1, borderColor: 'transparent', shadowColor: '#000', shadowOffset: { width: 0, height: 1}, shadowOpacity: 0.1, shadowRadius: 2, elevation: 2 },
  faultOptionSelected: { borderColor: Colors.light.tint, borderWidth: 2 },
  checkIconContainer: { position: 'absolute', top: 12, right: 12, zIndex: 1 },
  faultOptionImage: { width: '100%', aspectRatio: 4 / 3, borderRadius: 8, marginBottom: 12 },
  faultOptionTextContainer: { paddingHorizontal: 4 },
  faultOptionTitle: { fontSize: 16, fontWeight: 'bold' },
  faultOptionDescription: { fontSize: 14, marginTop: 4 },
  locationContainer: { borderRadius: 12, padding: 12, shadowColor: '#000', shadowOffset: { width: 0, height: 1}, shadowOpacity: 0.1, shadowRadius: 2, elevation: 2 },
  mapPreview: { width: '100%', height: 160, borderRadius: 8, overflow: 'hidden', marginBottom: 12, justifyContent: 'center', alignItems: 'center' },
  mapImage: { width: '100%', height: '100%', opacity: 0.8 },
  mapPin: { position: 'absolute' },
  myLocationButton: { position: 'absolute', bottom: 8, right: 8, padding: 6, borderRadius: 8, shadowColor: '#000', shadowOffset: { width: 0, height: 1}, shadowOpacity: 0.2, shadowRadius: 2, elevation: 3 },
  addressInputContainer: { flexDirection: 'row', alignItems: 'center', borderRadius: 8, padding: 12, borderWidth: 1 },
  addressInput: { flex: 1, marginLeft: 8, fontSize: 16, padding: 0 },
  currentLocationText: { fontSize: 12, marginTop: 8, paddingHorizontal: 4 },
  uploadButton: { width: 96, height: 96, borderRadius: 12, borderWidth: 2, borderStyle: 'dashed', justifyContent: 'center', alignItems: 'center', marginRight: 12 },
  uploadButtonText: { fontSize: 12, fontWeight: '500', marginTop: 4 },
  uploadedImageContainer: { width: 96, height: 96, borderRadius: 12, marginRight: 12, borderWidth: 1, borderColor: '#e5e7eb' },
  uploadedImage: { width: '100%', height: '100%', borderRadius: 12 },
  removeImageButton: { position: 'absolute', top: 4, right: 4, backgroundColor: 'rgba(0,0,0,0.5)', borderRadius: 12, width: 20, height: 20, justifyContent: 'center', alignItems: 'center' },
  descriptionInput: { width: '100%', minHeight: 120, borderRadius: 12, borderWidth: 1, padding: 16, fontSize: 16, textAlignVertical: 'top' },
  stickyFooter: { position: 'absolute', bottom: 0, left: 0, right: 0, padding: 16, borderTopWidth: 1, shadowColor: '#000', shadowOffset: { width: 0, height: -2 }, shadowOpacity: 0.05, shadowRadius: 4, elevation: 10 },
  submitButton: { height: 48, borderRadius: 12, flexDirection: 'row', justifyContent: 'center', alignItems: 'center', gap: 8 },
  submitButtonText: { color: 'white', fontSize: 18, fontWeight: 'bold' },
});
