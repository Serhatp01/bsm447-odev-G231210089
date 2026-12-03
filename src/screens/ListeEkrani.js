import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  ActivityIndicator,
  TouchableOpacity,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

const API_URL =
  'https://raw.githubusercontent.com/Hipo/university-domains-list/master/world_universities_and_domains.json';

export default function ListeEkrani() {
  const [universiteler, setUniversiteler] = useState([]);
  const [yukleniyor, setYukleniyor] = useState(true);
  const [hata, setHata] = useState(null);

  useEffect(() => {
    verileriGetir();
  }, []);

  const verileriGetir = async () => {
    setYukleniyor(true);
    setHata(null);

    let zamanlayici;
    const zamanAsimi = new Promise((_, reject) => {
      zamanlayici = setTimeout(() => {
        reject(new Error('ZamanAsimi'));
      }, 12000);
    });

    try {
      // Adresin sonuna anlık zaman damgası ekleyerek Android önbelleğini devre dışı bırakıyoruz
      const onbelleksizUrl = `${API_URL}?t=${Date.now()}`;
      const cevap = await Promise.race([
        fetch(onbelleksizUrl, {
          cache: 'no-store',
          headers: {
            'Cache-Control': 'no-cache, no-store, must-revalidate',
            Pragma: 'no-cache',
          },
        }),
        zamanAsimi,
      ]);
      clearTimeout(zamanlayici);

      if (!cevap.ok) {
        throw new Error('Sunucudan geçerli yanıt alınamadı.');
      }

      const tumVeri = await cevap.json();
      const almanyaUniversiteleri = tumVeri.filter(
        (uni) => uni.alpha_two_code === 'DE'
      );

      setUniversiteler(almanyaUniversiteleri);
    } catch (err) {
      clearTimeout(zamanlayici);
      if (err.message === 'ZamanAsimi') {
        setHata('Bağlantı zaman aşımına uğradı. Lütfen tekrar deneyin.');
      } else {
        setHata('İnternet bağlantısı yok veya veriler şu an alınamıyor.');
      }
    } finally {
      setYukleniyor(false);
    }
  };

  if (yukleniyor) {
    return (
      <View style={styles.merkezKapsayici}>
        <ActivityIndicator size="large" color="#1d4ed8" />
        <Text style={styles.yukleniyorYazisi}>
          Almanya üniversiteleri yükleniyor...
        </Text>
      </View>
    );
  }

  if (hata) {
    return (
      <View style={styles.merkezKapsayici}>
        <Ionicons name="cloud-offline-outline" size={56} color="#dc2626" />
        <Text style={styles.hataBaslik}>Bağlantı Hatası</Text>
        <Text style={styles.hataMesaji}>{hata}</Text>
        <TouchableOpacity style={styles.tekrarButton} onPress={verileriGetir}>
          <Text style={styles.tekrarButtonYazi}>Tekrar dene</Text>
        </TouchableOpacity>
      </View>
    );
  }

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
  merkezKapsayici: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
    backgroundColor: '#f8fafc',
  },
  yukleniyorYazisi: {
    marginTop: 12,
    fontSize: 15,
    color: '#334155',
    fontWeight: '500',
  },
  hataBaslik: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#0f172a',
    marginTop: 12,
  },
  hataMesaji: {
    fontSize: 14,
    color: '#64748b',
    textAlign: 'center',
    marginTop: 6,
    marginBottom: 20,
  },
  tekrarButton: {
    backgroundColor: '#1d4ed8',
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 8,
  },
  tekrarButtonYazi: {
    color: '#ffffff',
    fontSize: 15,
    fontWeight: '600',
  },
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