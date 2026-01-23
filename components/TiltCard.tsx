import { PropsWithChildren } from 'react';
import Animated, {
    useAnimatedStyle,
    useAnimatedSensor,
    SensorType,
    withSpring,
    interpolate,
} from 'react-native-reanimated';
import { StyleProp, StyleSheet, ViewStyle } from 'react-native';

interface TiltCardProps {
    maxAngle?: number;
    width: number;
    height: number;
    style?: StyleProp<ViewStyle>;
}

export const TiltCard = ({
    children,
    maxAngle = 25,
    width,
    height,
    style,
}: PropsWithChildren<TiltCardProps>) => {
    const rotation = useAnimatedSensor(SensorType.ROTATION, {
        interval: 20
    });

    const cardStyle = useAnimatedStyle(() => {
        const { pitch, roll, yaw } = rotation.sensor.value;

        // Map device rotation to card rotation
        const rotateX = interpolate(
            pitch,
            [-1, 1],
            [maxAngle, -maxAngle]
        );

        const rotateY = interpolate(
            roll,
            [-1, 1],
            [-maxAngle, maxAngle]
        );

        const rotateZ = interpolate(
            yaw,
            [-Math.PI, Math.PI],
            [-maxAngle, maxAngle]
        );

        return {
            transform: [
                { perspective: 1000 },
                { rotateX: withSpring(`${rotateX}deg`, { damping: 20, stiffness: 90 }) },
                { rotateY: withSpring(`${rotateY}deg`, { damping: 20, stiffness: 90 }) },
                { rotateZ: withSpring(`${rotateZ}deg`, { damping: 20, stiffness: 90 }) },
            ],
        };
    });

    const glareStyle = useAnimatedStyle(() => {
        const { pitch, roll, yaw } = rotation.sensor.value;

        // Map rotation to glare position
        const glareX = interpolate(roll, [-1, 1], [-100, 100]);
        const glareY = interpolate(pitch, [-1, 1], [-100, 100]);

        // Calculate opacity based on tilt amount (including yaw)
        const tiltAmount = Math.abs(pitch) + Math.abs(roll) + Math.abs(yaw) / Math.PI;
        const opacity = interpolate(tiltAmount, [0, 2], [0, 0.6]);

        // Add rotation to glare based on yaw
        const glareRotation = interpolate(yaw, [-Math.PI, Math.PI], [-45, 45]);

        return {
            opacity: withSpring(opacity, { damping: 20 }),
            transform: [
                { translateX: withSpring(glareX, { damping: 20 }) },
                { translateY: withSpring(glareY, { damping: 20 }) },
                { rotate: withSpring(`${glareRotation}deg`, { damping: 20 }) },
            ],
        };
    });

    return (
        <Animated.View style={[styles.container, { width, height }, style]}>
            <Animated.View style={[styles.card, cardStyle]}>
                {children}
                {/* <Animated.View style={[styles.glare, glareStyle]} /> */}
            </Animated.View>
        </Animated.View>
    );
};

const styles = StyleSheet.create({
    container: {
        alignItems: 'center',
        justifyContent: 'center',
    },
    card: {
        width: '100%',
        height: '100%',
        borderRadius: 12,
        overflow: 'hidden',
    },
    glare: {
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        borderRadius: 12,
        backgroundColor: 'rgba(255, 255, 255, 0.8)',
        pointerEvents: 'none',
    },
});
