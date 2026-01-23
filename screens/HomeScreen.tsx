import { StyleSheet, View, TouchableOpacity } from 'react-native';
import Animated, { useAnimatedSensor, SensorType, useAnimatedStyle, withSpring } from 'react-native-reanimated';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';

type RootStackParamList = {
    Home: undefined;
    Card: undefined;
    PokemonCard: undefined;
};

type NavigationProp = NativeStackNavigationProp<RootStackParamList>;

export default function HomeScreen() {
    const navigation = useNavigation<NavigationProp>();

    const rotation = useAnimatedSensor(SensorType.ROTATION, {
        interval: 20
    });

    const foregroundStyle = useAnimatedStyle(() => {
        const { pitch, roll } = rotation.sensor.value;

        return {
            transform: [
                { translateX: withSpring(-roll * 20, { damping: 200 }) },
                { translateY: withSpring(-pitch * 20, { damping: 200 }) },
            ],
        };
    });

    const backgroundStyle = useAnimatedStyle(() => {
        const { pitch, roll } = rotation.sensor.value;

        return {
            transform: [
                { translateX: withSpring(roll * 50, { damping: 200 }) },
                { translateY: withSpring(pitch * 50, { damping: 200 }) },
            ],
        };
    });

    return (
        <View style={styles.container}>
            <Animated.Image style={backgroundStyle} source={require('../assets/wallp.jpeg')} />
            <Animated.Image style={[styles.foreground, foregroundStyle]} source={require('../assets/mikkueren.png')} />

            {/* Navigation Buttons */}
            <TouchableOpacity
                style={[styles.floatingButton, styles.leftButton]}
                onPress={() => navigation.navigate('Card')}
                activeOpacity={0.8}
            >
                <Animated.Text style={styles.buttonText}>C</Animated.Text>
            </TouchableOpacity>

            <TouchableOpacity
                style={[styles.floatingButton, styles.rightButton]}
                onPress={() => navigation.navigate('PokemonCard')}
                activeOpacity={0.8}
            >
                <Animated.Text style={styles.buttonText}>P</Animated.Text>
            </TouchableOpacity>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
    },
    foreground: {
        position: 'absolute',
        width: '100%',
        objectFit: 'contain',
        bottom: -60,
    },
    floatingButton: {
        position: 'absolute',
        bottom: 40,
        width: 60,
        height: 60,
        borderRadius: 30,
        backgroundColor: '#fff',
        alignItems: 'center',
        justifyContent: 'center',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 8,
        elevation: 8,
    },
    leftButton: {
        left: 30,
    },
    rightButton: {
        right: 30,
    },
    buttonText: {
        fontSize: 20,
        fontWeight: 'bold',
        color: '#000',
    },
});
