import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, Dimensions, Alert, TouchableOpacity } from 'react-native';
import { Stack, useRouter } from 'expo-router';
import QRCode from 'react-native-qrcode-svg';
import { Ionicons } from '@expo/vector-icons';
import Animated, { FadeInDown } from 'react-native-reanimated';

const { width } = Dimensions.get('window');

export default function GenerateQR() {
    const router = useRouter();
    const [timeLeft, setTimeLeft] = useState(300); // 5 minutes in seconds
    const attendanceId = '1234';

    useEffect(() => {
        const interval = setInterval(() => {
            setTimeLeft((prev) => {
                if (prev <= 0) {
                    clearInterval(interval);
                    return 0;
                }
                return prev - 1;
            });
        }, 1000);

        return () => clearInterval(interval);
    }, []);

    const formatTime = (seconds) => {
        const minutes = Math.floor(seconds / 60);
        const secs = seconds % 60;
        return `${minutes.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
    };

    const handleBack = () => {
        Alert.alert(
            "End Session",
            "Do you want to return to the main page? The QR code session will end.",
            [
                {
                    text: "Cancel",
                    style: "cancel"
                },
                {
                    text: "Confirm",
                    onPress: () => router.back(),
                    style: "destructive"
                }
            ]
        );
    };

    return (

        <View style={styles.container}>
            {/* Custom Header */}
            <View style={styles.header}>
                <TouchableOpacity onPress={handleBack} style={styles.backButton}>
                    <Ionicons name="arrow-back" size={28} color="black" />
                </TouchableOpacity>
                <Text style={styles.headerTitle}>Return</Text>
                <View style={{ width: 28 }} />
            </View>
            <Stack.Screen
                options={{
                    headerTitle: 'QR Code',
                    headerStyle: { backgroundColor: '#F8F9FB' },
                    headerShadowVisible: false,
                    headerTintColor: 'black',
                    headerTitleStyle: { fontWeight: 'bold' },
                    headerBackTitleVisible: false, // Hide "Back" text on iOS
                }}
            />

            <Animated.View entering={FadeInDown.delay(100).springify()} style={styles.card}>
                <Text style={styles.title}>Scan to Check-in</Text>
                <Text style={styles.subtitle}>Attendance ID: {attendanceId}</Text>

                <View style={styles.qrContainer}>
                    <QRCode
                        value={attendanceId} // In a real app complexity, this might be a token
                        size={width * 0.5}
                    />
                </View>

                <View style={styles.timerContainer}>
                    <Ionicons name="timer-outline" size={20} color="#D97706" style={{ marginRight: 6 }} />
                    <Text style={styles.timerText}>Expires in: {formatTime(timeLeft)}</Text>
                </View>
            </Animated.View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#F8F9FB',
        alignItems: 'center',
        paddingTop: 40,
        paddingHorizontal: 20,
    },
    card: {
        backgroundColor: 'white',
        width: '100%',
        padding: 30,
        borderRadius: 20,
        alignItems: 'center',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.1,
        shadowRadius: 10,
        elevation: 5,
    },
    title: {
        fontSize: 22,
        fontWeight: 'bold',
        color: '#000',
        marginBottom: 8,
    },
    subtitle: {
        fontSize: 14,
        color: '#666',
        marginBottom: 30,
        fontWeight: '600',
    },
    qrContainer: {
        marginBottom: 40,
        padding: 10, // Create some breathing room if needed, or remove if specific border needed
    },
    timerContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#FFF7ED', // Light orange/beige background
        paddingVertical: 12,
        paddingHorizontal: 24,
        borderRadius: 30,
    },
    timerText: {
        color: '#D97706', // Darker orange text
        fontWeight: 'bold',
        fontSize: 16,
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        width: '100%',
        marginBottom: 20,
    },
    backButton: {
        padding: 5,
    },
    headerTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#000',
    },
});
