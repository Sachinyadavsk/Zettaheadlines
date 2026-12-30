import { StatusBar, StyleSheet, Text, View } from 'react-native'
import React from 'react'
import BackArrow from '../components/BackArrow';

const FeaturedScreen = ({ route }) => {
    const { category } = route.params || {};
    return (
        <View style={styles.container}>
            <BackArrow title={category} />
            <StatusBar
                barStyle="dark-content"
                backgroundColor="#324977"
            />
        </View>
    )
}

export default FeaturedScreen

const styles = StyleSheet.create({
    container: {
        flex: 1
    }
})