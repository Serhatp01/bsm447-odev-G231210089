import React, {useState, useCallback} from "react";
import {View, Text, StyleSheet, FlatList, TouchableOpacity} from 'react-native';
import { useFocusEffect } from "@react-navigation/native";
import {Ionicons} from '@expo/vector-icons';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function TercihListemEkrani({navigation}) 
    {const DEPO_KEY = '@tercih_listesi';
    const [tercihler, setTercihler] = useState([]);

    useFocusEffect(
        useCallback(() => {
            tercihleriGetir();
        }, []) 
    );

    const tercihleriGetir = async () => {
        try {
            const kayitliVeri = await AsyncStorage.getItem(DEPO_KEY);
            const liste = kayitliVeri ? JSON.parse(kayitliVeri) : [];
            setTercihler(liste);
        }
        catch (hata) {
            console.log('Tercihler getirilirken hata oluştu:', hata);
        }
    };

    const tercihKartiCiz = ({item, index}) => (
        <TouchableOpacity style={styles.kart} 
        activeOpacity={0.75} 
        onPress={() => navigation.navigate('Detay', {universite: item})}>
            <View style={styles.siraRozeti}>
                <Text style ={styles.siraNo}>{index + 1}.</Text>
            </View>

            <View style={styles.bilgiKarti}>
                <Text style={styles.universiteAdi}>{item.name}</Text>
                <Text style={styles.alanAdi}>
                    {item.domains && item.domains[0] ? item.domains[0] : ''}
                </Text>
            </View>

            <Ionicons name="chevron-forward" size={20} color="#94a3b8" />
        </TouchableOpacity>
    );

        if (tercihler.length === 0) {
            return (
                <View style={styles.bosKapsayici}>
                <Ionicons name="bookmark-outline" size={56} color="#94a3b8" />
                    <Text style={styles.bosBaslik}>Tercih listesi henüz boş</Text>
                    <Text style={styles.bosAciklama}>
                        Üniversiteler ekranından kaydettiğiniz üniversiteler burada görünecek.
                    </Text>
                </View>
            );
        }

        return (
            <View style={styles.kapsayici}>
                <Text style={styles.ustBilgi}>Toplam {tercihler.length} üniversite </Text>
            <FlatList
                data={tercihler}
                keyExtractor={(item, index) => `${item.name}-${index}`}
                renderItem={tercihKartiCiz}
                contentContainerStyle={styles.listeIcerik}
                showsVerticalScrollIndicator={false}
            />
            </View>
        );}


const styles = StyleSheet.create({
  kapsayici: {
    flex: 1,
    backgroundColor: '#f1f5f9',
    paddingHorizontal: 16,
    paddingTop: 12,
  },
  bosKapsayici: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 28,
    backgroundColor: '#f8fafc',
  },
  bosBaslik: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#0f172a',
    marginTop: 12,
  },
  bosAciklama: {
    fontSize: 14,
    color: '#64748b',
    textAlign: 'center',
    marginTop: 6,
    lineHeight: 20,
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
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#ffffff',
    padding: 14,
    borderRadius: 12,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: '#e2e8f0',
    elevation: 1,
  },
  siraRozeti: {
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: '#eff6ff',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
    borderWidth: 1,
    borderColor: '#bfdbfe',
  },
  siraNo: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#1e40af',
  },
  bilgiKarti: {
    flex: 1,
    marginRight: 8,
  },
  universiteAdi: {
    fontSize: 15,
    fontWeight: '700',
    color: '#0f172a',
  },
  alanAdi: {
    fontSize: 13,
    color: '#1d4ed8',
    marginTop: 3,
  },
});