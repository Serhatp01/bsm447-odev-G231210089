import React from "react";
import {View, Text, StyleSheet} from 'react-native';

export default function TercihListemEkrani(){
    return(
        <View style = {styles.kapsayici}>
            <Text style = {styles.baslik}>Tercih Listem</Text>
                        <Text style = {styles.altBaslik}>Tercih edilen üniversiteler</Text>
            <Text>  </Text>
        </View>
    );
}

const styles = StyleSheet.create({
    kapsayici: {flex: 1, justifyContent: 'center', alignItems: 'center', padding: 16},
    baslik: {fontSize: 18, fontWeight: 'bold', marginBottom: 8}, 
    altBaslik: {fontSize: 15, fontWeight: 'normal', marginBottom: 20}
});