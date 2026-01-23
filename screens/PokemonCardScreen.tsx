import { Image, StyleSheet, useWindowDimensions, View, TouchableOpacity, Text } from 'react-native';
import { TiltCard } from '../components/TiltCard';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';

type RootStackParamList = {
    Home: undefined;
    Card: undefined;
    PokemonCard: undefined;
};

type NavigationProp = NativeStackNavigationProp<RootStackParamList>;

export default function PokemonCardScreen() {
    const navigation = useNavigation<NavigationProp>();
    const { width } = useWindowDimensions();
    const cardWidth = width * 0.7;
    const cardHeight = cardWidth * 1.5;

    return (
        <View style={styles.container}>
            <TiltCard width={cardWidth} height={cardHeight}>
                <Image
                    source={require('../assets/pokemoncard.jpeg')}
                    style={{
                        width: cardWidth,
                        height: cardHeight,
                        borderRadius: 12,
                    }}
                    resizeMode="cover"
                />
            </TiltCard>

            {/* Navigation Buttons */}
            <TouchableOpacity
                style={[styles.floatingButton, styles.leftButton]}
                onPress={() => navigation.navigate('Card')}
                activeOpacity={0.8}
            >
                <Text style={styles.buttonText}>←</Text>
            </TouchableOpacity>

            <TouchableOpacity
                style={[styles.floatingButton, styles.rightButton]}
                onPress={() => navigation.navigate('Home')}
                activeOpacity={0.8}
            >
                <Text style={styles.buttonText}>🏠</Text>
            </TouchableOpacity>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: '#1a1a2e',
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
