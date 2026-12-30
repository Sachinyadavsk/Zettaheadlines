import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import Ionicons from '@react-native-vector-icons/ionicons'

const GridLists = () => {
    return (
        <View style={styles.container}>
            <View style={styles.layoutContent}>
                <Text style={{ fontSize: 15 }}>News</Text>
                <Ionicons name='close-outline' color="#000000" size={25} />
            </View>
        </View>
    )
}

export default GridLists

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#FFFFFF'
    },
    layoutContent: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        paddingHorizontal:60,
    }
})