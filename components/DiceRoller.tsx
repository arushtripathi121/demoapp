import { View, Text, StyleSheet, Image, TouchableOpacity } from 'react-native'
import React, { useState } from 'react'
import icon1 from '../assets/icons8-dice-one-50.png';
import icon2 from '../assets/icons8-dice-two-50.png';
import icon3 from '../assets/icons8-dice-three-50.png';
import icon4 from '../assets/icons8-dice-four-50.png';
import icon5 from '../assets/icons8-dice-five-50.png';
import icon6 from '../assets/icons8-dice-six-50.png';


const DiceRoller = () => {

    const [icon, setIcon] = useState(icon1);

    const roll = () => {
        let rolling = setInterval(() => {
            const num = Math.floor(Math.random() * 6) + 1;
            const icons = [icon1, icon2, icon3, icon4, icon5, icon6];
            setIcon(icons[num - 1]);
        }, 150);

        setTimeout(() => {
            clearInterval(rolling);
            const final = Math.floor(Math.random() * 6) + 1;
            const icons = [icon1, icon2, icon3, icon4, icon5, icon6];
            setIcon(icons[final - 1]);
        }, 1000);
    };


    return (
        <View style={styles.container}>
            <Image source={icon} style={[{ width: 100, height: 100 }, styles.image]} />
            <TouchableOpacity style={styles.btn} onPress={(() => roll())}>
                <Text style={styles.btn_text}>Roll</Text>
            </TouchableOpacity>
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
    },
    image: {
        backgroundColor: '#ECECEC',
    },
    btn: {
        borderWidth: 1,
        paddingHorizontal: 20,
        paddingVertical: 5,
        borderRadius: 40,
        backgroundColor: '#111111'
    },
    btn_text: {
        color: 'white',
        fontWeight: 'semibold',
        fontSize: 18,
        letterSpacing: 5,
    }

});

export default DiceRoller