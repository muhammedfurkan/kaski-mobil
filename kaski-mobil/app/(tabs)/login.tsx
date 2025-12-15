import React, { useState } from 'react';
import { StyleSheet, View, Text, TextInput, TouchableOpacity, Image, SafeAreaView, ScrollView, StatusBar, useColorScheme } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import Colors from '@/constants/Colors';
import { useRouter } from 'expo-router';

export default function LoginScreen() {
  const [passwordVisible, setPasswordVisible] = useState(false);
  const colorScheme = useColorScheme();
  const theme = colorScheme === 'dark' ? 'dark' : 'light';
  const router = useRouter();

  return (
    <SafeAreaView style={[styles.safeArea, { backgroundColor: Colors[theme].background }]}>
      <StatusBar barStyle={colorScheme === 'dark' ? "light-content" : "dark-content"} />
      <ScrollView contentContainerStyle={styles.scrollContainer}>
        <View style={[styles.container, { backgroundColor: Colors[theme].card }]}>
          {/* Header / Logo Area */}
          <View style={styles.header}>
            <View style={[styles.logoContainer, { backgroundColor: Colors[theme].card, borderColor: Colors[theme].border }]}>
              <Image
                source={{ uri: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAI1MxDREVQw0o2dEpP138p0A2l_eeMW3i3I-bFhIkXzk9R3gcXhc_UzADofnL9LI1WWnrr4cWRT-tFVQsgURsiVM7rYlPP6R3vBc4sPVgqOuORjP7rzsvvd0Ci69Im5CmTT3fqXW_erxjPwRFmVCaZrMtCAez0SonapBXdfEOJW8w_Oe3tyc8iCakpS2HBIJ1V7H6yfpju7rwUuS739Q2vUnNOp0llBbewKKzraUVJQMy12IGusUdP3g3pGQEQuRtZUl6aVLB0xHw' }}
                style={styles.logo}
              />
            </View>
            <Text style={[styles.title, { color: Colors[theme].text }]}>KASKİ Mobil</Text>
            <Text style={[styles.subtitle, { color: Colors[theme].icon }]}>Arıza bildirim ve abonelik işlemleriniz için giriş yapın.</Text>
          </View>

          {/* Tabs */}
          <View style={[styles.tabsContainer, { borderColor: Colors[theme].border }]}>
            <TouchableOpacity style={[styles.tab, styles.activeTab]}>
              <Text style={[styles.tabText, styles.activeTabText]}>Giriş Yap</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.tab}>
              <Text style={[styles.tabText, { color: Colors[theme].icon }]}>Kayıt Ol</Text>
            </TouchableOpacity>
          </View>

          {/* Login Form */}
          <View style={styles.formContainer}>
            {/* Input: Phone/Email/TC */}
            <View style={styles.inputGroup}>
              <Text style={[styles.label, { color: Colors[theme].text }]}>T.C. Kimlik / E-Posta / Telefon</Text>
              <View style={styles.inputContainer}>
                <MaterialIcons name="person" size={20} color={Colors[theme].icon} style={styles.icon} />
                <TextInput
                  style={[styles.input, { borderColor: Colors[theme].border, backgroundColor: Colors[theme].background, color: Colors[theme].text }]}
                  placeholder="Bilgilerinizi giriniz"
                  placeholderTextColor={Colors[theme].icon}
                />
              </View>
            </View>

            {/* Input: Password */}
            <View style={styles.inputGroup}>
              <View style={styles.labelContainer}>
                <Text style={[styles.label, { color: Colors[theme].text }]}>Şifre</Text>
                <TouchableOpacity>
                  <Text style={styles.forgotPassword}>Şifremi Unuttum?</Text>
                </TouchableOpacity>
              </View>
              <View style={styles.inputContainer}>
                <MaterialIcons name="lock" size={20} color={Colors[theme].icon} style={styles.icon} />
                <TextInput
                  style={[styles.input, { borderColor: Colors[theme].border, backgroundColor: Colors[theme].background, color: Colors[theme].text }]}
                  placeholder="••••••••"
                  placeholderTextColor={Colors[theme].icon}
                  secureTextEntry={!passwordVisible}
                />
                <TouchableOpacity onPress={() => setPasswordVisible(!passwordVisible)} style={styles.eyeIcon}>
                  <MaterialIcons name={passwordVisible ? 'visibility' : 'visibility-off'} size={20} color={Colors[theme].icon} />
                </TouchableOpacity>
              </View>
            </View>

            {/* Primary Action */}
            <TouchableOpacity style={styles.primaryButton} onPress={() => router.push('/home')}>
              <Text style={styles.primaryButtonText}>Giriş Yap</Text>
            </TouchableOpacity>

            {/* Divider */}
            <View style={styles.dividerContainer}>
              <View style={[styles.divider, { backgroundColor: Colors[theme].border }]} />
              <Text style={[styles.dividerText, { color: Colors[theme].icon }]}>veya</Text>
              <View style={[styles.divider, { backgroundColor: Colors[theme].border }]} />
            </View>

            {/* E-Devlet Login */}
            <TouchableOpacity style={styles.eDevletButton}>
              <View style={styles.eDevletIconContainer}>
                <MaterialIcons name="account-balance" size={18} color="white" />
              </View>
              <Text style={styles.eDevletButtonText}>e-Devlet ile Giriş Yap</Text>
            </TouchableOpacity>
          </View>

          {/* Footer */}
          <View style={styles.footer}>
            <Text style={[styles.footerText, { color: Colors[theme].icon }]}>
              Henüz hesabınız yok mu?{' '}
              <Text style={styles.footerLink}>Hemen Kayıt Olun</Text>
            </Text>
            <View style={styles.legalContainer}>
              <Text style={[styles.legalText, { color: Colors[theme].icon }]}>
                Devam ederek <Text style={styles.underline}>Kullanım Koşulları</Text> ve <Text style={styles.underline}>Gizlilik Politikası</Text>'nı kabul etmiş olursunuz.
              </Text>
            </View>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
  },
  scrollContainer: {
    flexGrow: 1,
    justifyContent: 'center',
  },
  container: {
    flex: 1,
    maxWidth: 448,
    width: '100%',
    alignSelf: 'center',
  },
  header: {
    alignItems: 'center',
    paddingTop: 48,
    paddingBottom: 24,
    paddingHorizontal: 16,
  },
  logoContainer: {
    width: 96,
    height: 96,
    marginBottom: 16,
    borderRadius: 48,
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 1.5,
    elevation: 2,
    borderWidth: 1,
  },
  logo: {
    width: '100%',
    height: '100%',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 16,
    textAlign: 'center',
    marginTop: 8,
  },
  tabsContainer: {
    flexDirection: 'row',
    borderBottomWidth: 1,
    paddingHorizontal: 16,
  },
  tab: {
    flex: 1,
    paddingVertical: 12,
    alignItems: 'center',
    borderBottomWidth: 3,
    borderColor: 'transparent',
  },
  activeTab: {
    borderColor: Colors.light.tint,
  },
  tabText: {
    fontSize: 14,
    fontWeight: 'bold',
    letterSpacing: 0.5,
  },
  activeTabText: {
    color: Colors.light.tint,
  },
  formContainer: {
    flex: 1,
    paddingHorizontal: 24,
    paddingVertical: 24,
    gap: 20,
  },
  inputGroup: {
    gap: 6,
  },
  label: {
    fontSize: 14,
    fontWeight: '500',
  },
  labelContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  forgotPassword: {
    fontSize: 12,
    fontWeight: '600',
    color: Colors.light.tint,
  },
  inputContainer: {
    position: 'relative',
    flexDirection: 'row',
    alignItems: 'center',
  },
  icon: {
    position: 'absolute',
    left: 12,
  },
  input: {
    width: '100%',
    height: 48,
    paddingLeft: 40,
    paddingRight: 40,
    borderRadius: 12,
    borderWidth: 1,
    fontSize: 14,
  },
  eyeIcon: {
    position: 'absolute',
    right: 12,
  },
  primaryButton: {
    width: '100%',
    height: 48,
    marginTop: 8,
    backgroundColor: Colors.light.tint,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: Colors.light.tint,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 5,
  },
  primaryButtonText: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 16,
  },
  dividerContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 8,
  },
  divider: {
    flex: 1,
    height: 1,
  },
  dividerText: {
    marginHorizontal: 16,
    fontSize: 12,
    fontWeight: '500',
    textTransform: 'uppercase',
  },
  eDevletButton: {
    width: '100%',
    height: 48,
    backgroundColor: Colors.light.danger,
    borderRadius: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 12,
    shadowColor: Colors.light.danger,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 5,
  },
  eDevletIconContainer: {
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    padding: 4,
    borderRadius: 999,
  },
  eDevletButtonText: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 16,
  },
  footer: {
    paddingBottom: 32,
    paddingTop: 8,
    alignItems: 'center',
  },
  footerText: {
    fontSize: 14,
  },
  footerLink: {
    color: Colors.light.tint,
    fontWeight: 'bold',
  },
  legalContainer: {
    marginTop: 24,
    paddingHorizontal: 32,
  },
  legalText: {
    fontSize: 10,
    textAlign: 'center',
    lineHeight: 14,
  },
  underline: {
    textDecorationLine: 'underline',
  },
});
