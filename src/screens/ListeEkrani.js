import React from "react";
import {View,Text,StyleSheet} from 'react-native';

export default function ListeEkrani(){
    return(
        <View style={styles.kapsayici}>
            <Text style={styles.baslik}>Alman Üniversiteleri</Text>
            <Text>  </Text>
        </View>
    );
}

const styles = StyleSheet.create({
    kapsayici: {flex: 1, justifyContent: 'center', alignItems: 'center', padding:16},
    baslik: {fontSize:18, fontWeight: 'bold', marginBottom:8}
});