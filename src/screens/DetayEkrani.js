import React from "react";
import {View, Text, StyleSheet, ScrollView, TouchableOpacity, Linking, Alert} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export default function DetayEkrani ({route}){
    const { universite } = route.params;

    const siteyiAc = () => {
        if (universite.web_pages && universite.web_pages.length > 0) {
            Linking.openURL(universite.web_pages[0])
        }else {
            Alert.alert('Uyarı', 'Üniversite web sitesi bulunamadı.');
        }
    }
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

            <TouchableOpacity style={styles.buton} onPress={siteyiAc}>
                <Ionicons name="open-outline" size={20} color="#ffffff" />
                <Text style={styles.butonYazisi}>Web Sitesini Aç</Text>
            </TouchableOpacity>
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
    buton: {
        flexDirection: 'row',
        backgroundColor: '#1d4ed8',
        paddingVertical: 14,
        borderRadius: 10,
        justifyContent: 'center',
        alignItems: 'center',
        gap: 8,
    },
    butonYazisi: {color: '#ffffff', fontSize: 16, fontWeight: '600'},
});