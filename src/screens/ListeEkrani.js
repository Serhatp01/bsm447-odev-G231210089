import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';

const API_URL =
  'https://raw.githubusercontent.com/Hipo/university-domains-list/master/world_universities_and_domains.json';

export default function ListeEkrani() {
  // Almanya üniversitelerini hafızada (state) tutacağımız liste
  const [universiteler, setUniversiteler] = useState([]);

  // Ekran ilk açıldığında veriyi yalnızca BİR KEZ çeken yapı
  useEffect(() => {
    verileriGetir();
  }, []);

  const verileriGetir = async () => {
    try {
      const cevap = await fetch(API_URL);
      const tumVeri = await cevap.json();

      // 10 binden fazla kayıt içinden sadece ülke kodu "DE" (Almanya) olanları süzüyoruz
      const almanyaUniversiteleri = tumVeri.filter(
        (uni) => uni.alpha_two_code === 'DE'
      );

      setUniversiteler(almanyaUniversiteleri);
    } catch (hata) {
      console.log('Veri çekme hatası:', hata);
    }
  };

  return (
    <View style={styles.kapsayici}>
      <Text style={styles.bilgi}>
        Toplam {universiteler.length} Almanya üniversitesi çekildi.
      </Text>

      <ScrollView>
        {universiteler.slice(0, 15).map((uni, index) => (
          <View key={index} style={styles.satir}>
            <Text style={styles.ad}>{uni.name}</Text>
            <Text style={styles.alanAdi}>{uni.domains[0]}</Text>
          </View>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  kapsayici: { flex: 1, padding: 16, backgroundColor: '#f8fafc' },
  bilgi: { fontSize: 15, fontWeight: 'bold', marginBottom: 12, color: '#1d4ed8' },
  satir: {
    backgroundColor: '#ffffff',
    padding: 12,
    borderRadius: 8,
    marginBottom: 8,
    borderWidth: 1,
    borderColor: '#e2e8f0',
  },
  ad: { fontSize: 15, fontWeight: '600', color: '#0f172a' },
  alanAdi: { fontSize: 13, color: '#64748b', marginTop: 4 },
});