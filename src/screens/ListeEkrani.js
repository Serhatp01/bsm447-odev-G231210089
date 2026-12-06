import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  ActivityIndicator,
  TouchableOpacity,
  TextInput,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

const API_URL =
  'https://raw.githubusercontent.com/Hipo/university-domains-list/master/world_universities_and_domains.json';

export default function ListeEkrani({ navigation }) {
  const [universiteler, setUniversiteler] = useState([]);
  const [aramaMetni, setAramaMetni] = useState('');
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

  // Arama kutusuna yazılan metne göre büyük/küçük harf duyarsız süzme işlemi
  const filtrelenmisUniversiteler = universiteler.filter((uni) => {
    const aranan = aramaMetni.trim().toLowerCase();
    if (!aranan) return true;

    const adEslesiyor = uni.name.toLowerCase().includes(aranan);
    const eyaletEslesiyor = uni['state-province']
      ? uni['state-province'].toLowerCase().includes(aranan)
      : false;

    return adEslesiyor || eyaletEslesiyor;
  });

  const universiteKartiCiz = ({ item }) => (
    <TouchableOpacity
      style={styles.kart}
      activeOpacity={0.7}
      onPress={() => navigation.navigate('Detay', { universite: item })}
    >
      <View style={styles.kartUst}>
        <Text style={styles.universiteAdi}>{item.name}</Text>
        <Ionicons name="chevron-forward" size={20} color="#94a3b8" />
      </View>

      <View style={styles.bilgiSatiri}>
        <Ionicons name="globe-outline" size={15} color="#1d4ed8" />
        <Text style={styles.alanAdi}>
          {item.domains && item.domains[0]
            ? item.domains[0]
            : 'Alan adı belirtilmemiş'}
        </Text>
      </View>

      {item['state-province'] ? (
        <View style={styles.bilgiSatiri}>
          <Ionicons name="location-outline" size={15} color="#64748b" />
          <Text style={styles.eyalet}>{item['state-province']}</Text>
        </View>
      ) : null}
    </TouchableOpacity>
  );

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
      {/* Üst Arama Kutusu */}
      <View style={styles.aramaKapsayici}>
        <Ionicons name="search-outline" size={20} color="#64748b" />
        <TextInput
          style={styles.aramaInput}
          placeholder="Üniversite veya eyalet ara..."
          placeholderTextColor="#94a3b8"
          value={aramaMetni}
          onChangeText={setAramaMetni}
          autoCapitalize="none"
          autoCorrect={false}
        />
      </View>

      <Text style={styles.ustBilgi}>
        {filtrelenmisUniversiteler.length} üniversite listeleniyor
      </Text>

      <FlatList
        data={filtrelenmisUniversiteler}
        keyExtractor={(item, index) => `${item.name}-${index}`}
        renderItem={universiteKartiCiz}
        contentContainerStyle={styles.listeIcerik}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  kapsayici: {
    flex: 1,
    backgroundColor: '#f1f5f9',
    paddingHorizontal: 16,
    paddingTop: 12,
  },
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
  aramaKapsayici: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#ffffff',
    borderRadius: 10,
    paddingHorizontal: 12,
    height: 46,
    borderWidth: 1,
    borderColor: '#cbd5e1',
    marginBottom: 10,
  },
  aramaInput: {
    flex: 1,
    marginLeft: 8,
    fontSize: 15,
    color: '#0f172a',
  },
  ustBilgi: {
    fontSize: 14,
    fontWeight: '600',
    color: '#475569',
    marginBottom: 10,
  },
  listeIcerik: {
    paddingBottom: 20,
  },
  kart: {
    backgroundColor: '#ffffff',
    padding: 14,
    borderRadius: 10,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: '#e2e8f0',
    elevation: 1,
  },
  kartUst: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 6,
  },
  universiteAdi: {
    flex: 1,
    fontSize: 16,
    fontWeight: '700',
    color: '#0f172a',
    marginRight: 8,
  },
  bilgiSatiri: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 4,
  },
  alanAdi: {
    fontSize: 13,
    color: '#1d4ed8',
    marginLeft: 6,
    fontWeight: '500',
  },
  eyalet: {
    fontSize: 13,
    color: '#64748b',
    marginLeft: 6,
  },
});