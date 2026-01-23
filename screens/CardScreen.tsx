import { StyleSheet, View, TouchableOpacity, Text } from 'react-native';
import Animated, { useAnimatedSensor, SensorType, useAnimatedStyle, withSpring, interpolate } from 'react-native-reanimated';
import { LinearGradient } from 'expo-linear-gradient';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';

type RootStackParamList = {
    Home: undefined;
    Card: undefined;
    PokemonCard: undefined;
};

type NavigationProp = NativeStackNavigationProp<RootStackParamList>;

export default function CardScreen() {
    const navigation = useNavigation<NavigationProp>();
    const rotation = useAnimatedSensor(SensorType.ROTATION, {
        interval: 20
    });

    const shineStyle = useAnimatedStyle(() => {
        const { pitch } = rotation.sensor.value;

        // Map pitch to vertical position (-1 to 1 range to -100% to 200%)
        const translateY = interpolate(
            pitch,
            [-1, 1],
            [-900, 900]
        );

        return {
            transform: [
                { translateY: withSpring(translateY, { damping: 200, stiffness: 90 }) },
                { rotate: '30deg' }
            ],
        };
    });

    return (
        <View style={styles.container}>
            <View style={styles.card}>
                {/* <Animated.Text style={styles.number}>10</Animated.Text> */}
                <Animated.Image source={require('../assets/s.png')} style={{ zIndex: 0 }} />

                {/* Shine effect */}
                <Animated.View style={[styles.shineContainer, shineStyle]}>
                    <LinearGradient
                        colors={['transparent', 'rgba(255,255,255,0.3)', 'rgba(255,255,255,0.6)', 'rgba(255,255,255,0.3)', 'transparent']}
                        style={styles.shine}
                        start={{ x: 0, y: 0 }}
                        end={{ x: 0, y: 1 }}
                    />
                </Animated.View>
            </View>

            {/* Navigation Buttons */}
            <TouchableOpacity
                style={[styles.floatingButton, styles.leftButton]}
                onPress={() => navigation.navigate('Home')}
                activeOpacity={0.8}
            >
                <Text style={styles.buttonText}>←</Text>
            </TouchableOpacity>

            <TouchableOpacity
                style={[styles.floatingButton, styles.rightButton]}
                onPress={() => navigation.navigate('PokemonCard')}
                activeOpacity={0.8}
            >
                <Text style={styles.buttonText}>→</Text>
            </TouchableOpacity>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: '#1a1a1a',
    },
    card: {
        width: 250,
        height: 350,
        backgroundColor: '#2a2a2a',
        borderRadius: 20,
        alignItems: 'center',
        justifyContent: 'center',
        overflow: 'hidden',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 10 },
        shadowOpacity: 0.5,
        shadowRadius: 20,
        elevation: 10,
    },
    number: {
        fontSize: 120,
        fontWeight: 'bold',
        color: '#fff',
        zIndex: 1,
    },
    shineContainer: {
        position: 'absolute',
        width: '100%',
        height: 200,
        zIndex: 2,
    },
    shine: {
        width: '300%',
        height: '100%',
        marginLeft: '-100%',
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
        fontSize: 28,
        fontWeight: 'bold',
        color: '#000',
    },
});
