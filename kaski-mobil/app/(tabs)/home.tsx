import React from 'react';
import { StyleSheet, View, Text, SafeAreaView, ScrollView, TouchableOpacity, Image, StatusBar, useColorScheme } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { Link } from 'expo-router';
import Colors from '@/constants/Colors';

const QuickAccessItem = ({ icon, label, href }: { icon: any; label: string, href?: string }) => {
  const colorScheme = useColorScheme();
  const theme = colorScheme === 'dark' ? 'dark' : 'light';

  const content = (
    <View style={[styles.quickAccessItem, { backgroundColor: Colors[theme].card, borderColor: Colors[theme].border }]}>
      <View style={[styles.quickAccessIconContainer, { backgroundColor: `${Colors.light.tint}1A` }]}>
        <MaterialIcons name={icon} size={24} color={Colors.light.tint} />
      </View>
      <Text style={[styles.quickAccessLabel, { color: Colors[theme].text }]}>{label}</Text>
    </View>
  );

  if (href) {
    return <Link href={href} asChild><TouchableOpacity>{content}</TouchableOpacity></Link>;
  }

  return <TouchableOpacity>{content}</TouchableOpacity>;
};


const NewsCard = ({ category, title, description, image, categoryColor }: { category: string; title: string; description: string; image: string; categoryColor: string; }) => {
  const colorScheme = useColorScheme();
  const theme = colorScheme === 'dark' ? 'dark' : 'light';

  return (
    <View style={[styles.newsCard, { backgroundColor: Colors[theme].card, borderColor: Colors[theme].border }]}>
      <Image source={{ uri: image }} style={styles.newsCardImage} />
      <View style={styles.newsCardContent}>
        <Text style={[styles.newsCardCategory, { color: categoryColor }]}>{category}</Text>
        <Text style={[styles.newsCardTitle, { color: Colors[theme].text }]}>{title}</Text>
        <Text style={[styles.newsCardDescription, { color: Colors[theme].icon }]}>{description}</Text>
      </View>
    </View>
  );
};

export default function HomeScreen() {
  const colorScheme = useColorScheme();
  const theme = colorScheme === 'dark' ? 'dark' : 'light';

  return (
    <SafeAreaView style={[styles.safeArea, { backgroundColor: Colors[theme].background }]}>
      <StatusBar barStyle={colorScheme === 'dark' ? "light-content" : "dark-content"} />
      {/* Top App Bar */}
      <View style={[styles.appBar, { backgroundColor: Colors[theme].card, borderColor: Colors[theme].border }]}>
        <TouchableOpacity style={styles.appBarButton}>
          <MaterialIcons name="menu" size={24} color={Colors[theme].text} />
        </TouchableOpacity>
        <Text style={[styles.appBarTitle, { color: Colors[theme].text }]}>KASKİ</Text>
        <Link href="/notifications" asChild>
          <TouchableOpacity style={styles.appBarButton}>
            <MaterialIcons name="notifications" size={24} color={Colors[theme].text} />
            <View style={styles.notificationBadge} />
          </TouchableOpacity>
        </Link>
      </View>

      <ScrollView style={styles.container}>
        {/* Greeting Section */}
        <View style={styles.greetingSection}>
          <Text style={[styles.dateText, { color: Colors[theme].icon }]}>Pazartesi, 12 Şubat</Text>
          <Text style={[styles.greetingTitle, { color: Colors[theme].text }]}>Merhaba, Ahmet Bey</Text>
          <View style={styles.statusContainer}>
            <MaterialIcons name="check-circle" size={14} color="green" />
            <Text style={[styles.statusText, { color: Colors[theme].icon }]}>
              Kahramanmaraş Geneli Su Durumu: <Text style={styles.statusHighlight}>Normal</Text>
            </Text>
          </View>
        </View>

        {/* Hero Card: Fault Report */}
        <View style={styles.heroCardContainer}>
          <View style={[styles.heroCard, { backgroundColor: Colors[theme].card, borderColor: Colors[theme].border }]}>
            <Image
              source={{ uri: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCOm7_RlALPLqiLuojeYI3ebveZYhA4MpGmHhks3XdwA5at6GUNMd0JgPnW_OelVgiLta3C7iokPDQDB-WfxPDGWT9Bvs2Rc8H4u3A9ZUZb1zFEew_FT16kAxVSRlgiixCWwZmMB3Dhu2fn47ZOsLnsAa4z-BISSuGcnp3kXTCKSy1fHxNvB9m_FNS7Pk_XTkseFprjwXIDn5aDwRt2oRlGstuPq-VPJ3MHfwAr_C2DKzAcwAPgo5I5nRYAl93Kb-B8hOvRdmJorjU' }}
              style={styles.heroImage}
            />
            <View style={styles.heroImageOverlay}>
              <View style={styles.heroTag}>
                <Text style={styles.heroTagText}>Acil Durum</Text>
              </View>
            </View>
            <View style={styles.heroContent}>
              <Text style={[styles.heroTitle, { color: Colors[theme].text }]}>Hızlı Arıza Bildirimi</Text>
              <Text style={[styles.heroSubtitle, { color: Colors[theme].icon }]}>Su veya kanalizasyon arızalarını fotoğraf ekleyerek anında bize iletin.</Text>
              <Link href="/fault-report" asChild>
                <TouchableOpacity style={styles.heroButton}>
                  <MaterialIcons name="build" size={20} color="white" />
                  <Text style={styles.heroButtonText}>Arıza Bildir</Text>
                </TouchableOpacity>
              </Link>
            </View>
          </View>
        </View>

        {/* Quick Access Grid */}
        <View style={styles.quickAccessContainer}>
          <Text style={[styles.sectionTitle, { color: Colors[theme].text }]}>Hızlı İşlemler</Text>
          <View style={styles.quickAccessGrid}>
            <QuickAccessItem icon="receipt-long" label="Faturalarım" />
            <QuickAccessItem icon="history-edu" label="Başvurularım" href="/my-reports" />
            <QuickAccessItem icon="water-drop" label="Su Kesintileri" />
            <QuickAccessItem icon="support-agent" label="İletişim" />
          </View>
        </View>

        {/* Announcements / News Carousel */}
        <View style={styles.newsSection}>
            <View style={styles.newsHeader}>
                <Text style={[styles.sectionTitle, { color: Colors[theme].text }]}>Duyurular & Haberler</Text>
                <TouchableOpacity><Text style={styles.seeAllText}>Tümü</Text></TouchableOpacity>
            </View>
            <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.newsCarousel}>
                 <NewsCard
                    category="Bakım Çalışması"
                    title="Onikişubat İlçesi Planlı Su Kesintisi"
                    description="Altyapı yenileme çalışmaları nedeniyle 15 Şubat tarihinde su kesintisi yaşanacaktır."
                    image="https://lh3.googleusercontent.com/aida-public/AB6AXuCBBu6ljQibC0_vXqELQTAD1MwojgNAWS-QVP3wh6BF81YLmOqk-GRvwcb8fBFY1Bmg3MlUYWF474f7mvs9Gw9hUt6aJuLJxZbdG3JwbG5__DO1d5YfIqoknPPUWe-nAPil201yHSAs8ajgOnEZMw2V0pZxOG_oWut0cU_iMLK0KNnIByGxc0Fjrm1h0PIne7H6ERjdX4olYTT1utfdxMMMzr37gQ7YcnBbiTsSFH-72SuXV2oFVGue72UX34zTO99-CpSMB7Bq2Rw"
                    categoryColor={Colors.light.tint}
                />
                 <NewsCard
                    category="Ödeme"
                    title="Son Ödeme Tarihi Hatırlatması"
                    description="Şubat ayı su faturalarının son ödeme tarihi yaklaşıyor. Mobil ödeme kolaylığı."
                    image="https://lh3.googleusercontent.com/aida-public/AB6AXuAVxnQRypcDyvknnUXv_Fz2QaOgWF0nL0qwZX7b8-qHcco1Md-qTPmjwrPZu-6iT5LKUOz47tFZKh0wZxZxS5mfRJxN8QwLGwyughGEVZ0a6PN3hLbehc9yLL7sVUYh-mQgpVfUN-zn-JFXl5tZwSkHzJSpRW2hqVd58kx5dRPxUeiHgpas1ZD-0tNkBk8vrOY2kcpkLdXwcDePyw1cyDPvS9EbTOeN3phkgrPoq7pv4TvLHecAkz3xx2_1_W3GtSVUpnaTr56brC4"
                    categoryColor="orange"
                />
                 <NewsCard
                    category="Bilinçlendirme"
                    title="Su Tasarrufu İpuçları"
                    description="Geleceğimiz için suyumuzu koruyalım. Evde uygulayabileceğiniz basit yöntemler."
                    image="https://lh3.googleusercontent.com/aida-public/AB6AXuAYfoLgBAM_PehEY1I3dVbMLqQcru5hUMkRxphOzUiHMAVN-0bVItzGSSqSbjOZ6sgB8moaXp32svy9YGfp25-UBIJu7otnzFLM07f4D4SFktvrB4CWztYCIaMnHlGrwiKxCt5HIYx021emkFZLwomXGRN7lTog0LButQMmbAUxSNJtNVGeloBjlr6I6JDIFmrMSTaZPoq_urKPlffOqG_DHojKGFNrcjbcNfnZQD9_1GgVFAo8CiYeD4RUwSKEnSH8BfpNd4ADJ50"
                    categoryColor="green"
                />
            </ScrollView>
        </View>

        <View style={{ height: 100 }} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
  },
  container: {
    flex: 1,
  },
  appBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderBottomWidth: 1,
  },
  appBarButton: {
    padding: 8,
  },
  appBarTitle: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  notificationBadge: {
    position: 'absolute',
    top: 8,
    right: 8,
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: Colors.light.danger,
    borderWidth: 2,
  },
  greetingSection: {
    paddingHorizontal: 16,
    paddingVertical: 20,
  },
  dateText: {
    fontSize: 14,
    fontWeight: '500',
  },
  greetingTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    marginTop: 4,
  },
  statusContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 8,
    gap: 6,
  },
  statusText: {
    fontSize: 14,
  },
  statusHighlight: {
    fontWeight: 'bold',
    color: 'green',
  },
  heroCardContainer: {
    paddingHorizontal: 16,
  },
  heroCard: {
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 5,
    overflow: 'hidden',
    borderWidth: 1,
  },
  heroImage: {
    width: '100%',
    height: 128,
  },
  heroImageOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    justifyContent: 'flex-end',
    padding: 16,
    backgroundColor: 'rgba(0,0,0,0.4)',
  },
  heroTag: {
    backgroundColor: Colors.light.danger,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
    alignSelf: 'flex-start',
  },
  heroTagText: {
    color: 'white',
    fontSize: 12,
    fontWeight: 'bold',
    textTransform: 'uppercase',
  },
  heroContent: {
    padding: 16,
    gap: 12,
  },
  heroTitle: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  heroSubtitle: {
    fontSize: 14,
    lineHeight: 20,
  },
  heroButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: Colors.light.tint,
    height: 40,
    borderRadius: 8,
    paddingHorizontal: 16,
    gap: 8,
  },
  heroButtonText: {
    color: 'white',
    fontSize: 14,
    fontWeight: 'bold',
  },
  quickAccessContainer: {
    paddingHorizontal: 16,
    paddingTop: 24,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 12,
  },
  quickAccessGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginHorizontal: -6,
  },
  quickAccessItem: {
    width: '48%',
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    marginBottom: 12,
    marginHorizontal: '1%',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 2,
    borderWidth: 1,
  },
  quickAccessIconContainer: {
    width: 48,
    height: 48,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
  },
  quickAccessLabel: {
    fontSize: 14,
    fontWeight: 'bold',
  },
  newsSection: {
    paddingTop: 24,
    paddingBottom: 16,
  },
  newsHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    marginBottom: 12,
  },
  seeAllText: {
    fontSize: 14,
    fontWeight: '500',
    color: Colors.light.tint,
  },
  newsCarousel: {
    paddingLeft: 16,
    flexDirection: 'row',
  },
  newsCard: {
    width: 260,
    borderRadius: 8,
    borderWidth: 1,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 2,
    marginRight: 16,
    overflow: 'hidden',
  },
  newsCardImage: {
    width: '100%',
    height: 128,
  },
  newsCardContent: {
    padding: 12,
    flex: 1,
  },
  newsCardCategory: {
    fontSize: 12,
    fontWeight: '600',
    marginBottom: 4,
  },
  newsCardTitle: {
    fontSize: 14,
    fontWeight: 'bold',
    marginBottom: 8,
    lineHeight: 20,
  },
  newsCardDescription: {
    fontSize: 12,
    lineHeight: 16,
  },
});
