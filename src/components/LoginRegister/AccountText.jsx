import { View, Text, StyleSheet, Pressable } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context';
import { useState } from 'react';

export default function AccountText({action, questionText='', redirectText=''}){
    return(
        <View style={styles.container}>
            <Text style={styles.questionText}>{questionText}</Text>
            <Pressable onPress={action}>
                <Text style={styles.redirectText}>{redirectText}</Text>
            </Pressable>
        </View>
    )
}

const styles = StyleSheet.create({
    container:{
        alignSelf: 'stretch',
        alignItems: 'center',
        justifyContent: 'center',
        flexDirection: 'row',
        gap:6
    },
    questionText:{
        fontFamily: 'Inter_400Regular',
        fontSize:14,
        lineHeight:20,
        color: '#525260'
    },
    redirectText:{
        fontFamily: 'Inter_600SemiBold',
        fontSize:14,
        lineHeight:20,
        color: '#3460DB'
    }
})