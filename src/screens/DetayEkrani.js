import React, {useState, useEffect} from "react";
import {View, Text, StyleSheet, ScrollView, TouchableOpacity, Linking, Alert} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function DetayEkrani ({route}){
    const { universite } = route.params;

    const DEPO_KEY = '@tercih_listesi';
    const [kayitliMi, setKayitliMi] = useState(false);
    
    useEffect(() => {
        kayitliMiKontrol();
    }, []);

    const siteyiAc = () => {
        if (universite.web_pages && universite.web_pages.length > 0) {
            Linking.openURL(universite.web_pages[0])
        }else {
            Alert.alert('Uyarı', 'Üniversite web sitesi bulunamadı.');
        }
    }

    const kayitliMiKontrol = async () => {
        try {
            const kayitliVeri = await AsyncStorage.getItem(DEPO_KEY);
            const liste = kayitliVeri ? JSON.parse(kayitliVeri) : [];
            const varMi = liste.some((item) => item.name === universite.name);
            setKayitliMi(varMi);
        } catch (hata) {
            console.log('Kayıt durumu kontrol edilirken hata oluştu:', hata);
        }
    };

    const kaydetVeyaSil = async () => {
        try {
            const kayitliVeri = await AsyncStorage.getItem(DEPO_KEY);
            const mevcutListe = kayitliVeri ? JSON.parse(kayitliVeri) : [];
            
            if (kayitliMi) {
                const guncelListe = mevcutListe.filter((item) => item.name !== universite.name);
                await AsyncStorage.setItem(DEPO_KEY, JSON.stringify(guncelListe));
                setKayitliMi(false);
            } else {
                const guncelListe = [...mevcutListe, universite];
                await AsyncStorage.setItem(DEPO_KEY, JSON.stringify(guncelListe));
                setKayitliMi(true);
            }
        } catch (hata) {
            Alert.alert('Hata', 'İşlem sırasında hata oluştu.');
        }
    };

    return(
        <ScrollView contentContainerStyle={styles.kapsayici}>
            <View style = {styles.kart}>
                <Text style={styles.baslik}>{universite.name}</Text>
                
                <Text style={styles.etiket}>Ülke</Text>
                <Text style ={styles.deger}>{universite.country}</Text>
                {universite['state_province'] ?(
                <>
                <Text style={styles.etiket}>Eyalet/Bölge</Text>
                <Text style ={styles.deger}>{universite['state_province']}</Text>
                </>
                ): null}

                <Text style={styles.etiket}>Alan Adları (Domains)</Text>
                <Text style ={styles.deger}>
                    {universite.web_pages ? universite.web_pages.join('\n') : '-'}
                </Text>
            </View>

            <View style={styles.butonGrubu}>
        <TouchableOpacity
          activeOpacity={0.8}
          style={[
            styles.buton,
            kayitliMi ? styles.cikarButon : styles.kaydetButon,
          ]}
          onPress={kaydetVeyaSil}
        >
          <Ionicons
            name={kayitliMi ? 'checkmark-circle' : 'bookmark-outline'}
            size={20}
            color={kayitliMi ? '#dc2626' : '#ffffff'}
            style={styles.butonIkon}
          />
          <Text
            style={[
              styles.butonYazi,
              kayitliMi ? styles.cikarButonYazi : styles.kaydetButonYazi,
            ]}
          >
            {kayitliMi ? 'Tercih listemde (Çıkar)' : 'Tercih listeme kaydet'}
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          activeOpacity={0.8}
          style={[styles.buton, styles.webButon]}
          onPress={siteyiAc}
        >
          <Ionicons
            name="globe-outline"
            size={20}
            color="#1d4ed8"
            style={styles.butonIkon}
          />
          <Text style={styles.webButonYazi}>Web sitesini aç</Text>
        </TouchableOpacity>
      </View>
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    kapsayici: {flex: 1, justifyContent: 'center', alignItems: 'center', padding: 16},
    kart:{
        backgroundColor: '#ffffff',
        borderRadius: 12,
        padding: 16,
        marginBottom: 16,
        borderWidth: 1,
        borderColor: '#e2e8f0',
    },
    baslik: {fontSize: 20, fontWeight: 'bold', color: '#0f172a', marginBottom: 14},
    etiket: {fontSize: 12, fontWeight: '600' , color: '#64748b', marginTop: 10},
    deger: {fontSize: 15, color: '#1e293b', marginTop: 2},
    butonGrubu: 
    {
        marginTop: 4,
        gap: 12,
    },
    buton: {
        flexDirection: 'row',
        paddingVertical: 14,
        paddingHorizontal: 16,
        borderRadius: 12,
        justifyContent: 'center',
        alignItems: 'center',
    },
    butonIkon: {
        marginRight: 8,
    },
    butonYazi: {
        fontSize: 15,
        fontWeight: '600',
    },
    kaydetButon: {
        backgroundColor: '#1e40af',
        elevation: 2,
        shadowColor: '#1e40af',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.2,
        shadowRadius: 4,
    },
    kaydetButonYazi: {
        color: '#ffffff',
    },
    cikarButon: {
        backgroundColor: '#fef2f2',
        borderWidth: 1,
        borderColor: '#fecaca',
    },
    cikarButonYazi: {
        color: '#dc2626',
    },
    webButon: {
        backgroundColor: '#eff6ff',
        borderWidth: 1,
        borderColor: '#bfdbfe',
    },
    webButonYazi: {
        color: '#1d4ed8',
        fontSize: 15,
        fontWeight: '600',
    },
});