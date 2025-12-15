import React from 'react';
import { View, Text, StyleSheet, Pressable, ScrollView, Dimensions } from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import Animated, { FadeInDown, FadeInRight } from 'react-native-reanimated';

const { width } = Dimensions.get('window');

export default function LecturerHome() {
    const router = useRouter();

    const GridButton = ({ icon, title, subtitle, onPress, delay }) => (
        <Animated.View entering={FadeInRight.delay(delay).springify()} style={styles.gridButtonContainer}>
            <Pressable style={styles.gridButton} onPress={onPress}>
                <View style={styles.gridIconWrap}>
                    <Ionicons name={icon} size={28} color="black" />
                </View>
                <View>
                    <Text style={styles.gridTitle}>{title}</Text>
                    <Text style={styles.gridSubtitle}>{subtitle}</Text>
                </View>
            </Pressable>
        </Animated.View>
    );

    return (
        <View style={styles.container}>
            <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>

                {/* Header */}
                <Animated.View entering={FadeInDown.duration(500)} style={styles.header}>
                    <View>
                        <Text style={styles.headerTitle}>{"\n"}Hi, Lecturer Name</Text>
                        <Text style={styles.headerDate}>Monday, Nov 1</Text>
                    </View>
                    <Pressable onPress={() => router.push('/profile')}>
                        <Ionicons name="person-circle-outline" size={48} color="black" />
                    </Pressable>
                </Animated.View>

                {/* Top Cards Row */}
                <View style={styles.statsRow}>
                    {/* Upcoming Card */}
                    <Animated.View entering={FadeInDown.delay(100).springify()} style={styles.card}>
                        <Ionicons name="time-outline" size={24} color="black" style={{ marginBottom: 8 }} />
                        <Text style={styles.cardLabel}>Upcoming</Text>
                        <Text style={styles.cardValueBig}>AM1011</Text>
                        <Text style={styles.cardValueSmall}>09:00 AM</Text>
                    </Animated.View>

                    {/* Overall Card */}
                    <Animated.View entering={FadeInDown.delay(200).springify()} style={styles.card}>
                        <Text style={[styles.cardLabel, { marginBottom: 8 }]}>Overall</Text>
                        <View style={styles.circleContainer}>
                            <View style={styles.circleProgress}>
                                <Text style={styles.circlePercentage}>100%</Text>
                                <Text style={styles.circleLabel}>Present</Text>
                            </View>
                        </View>
                    </Animated.View>
                </View>

                {/* Generate QR Banner */}
                <Animated.View entering={FadeInDown.delay(300).springify()} style={styles.bannerContainer}>
                    <Pressable style={styles.banner} onPress={() => router.push('/generate-qr')}>
                        <View style={styles.bannerContent}>
                            <Ionicons name="qr-code" size={32} color="white" style={{ marginBottom: 8 }} />
                            <Text style={styles.bannerTitle}>Generate QR Code</Text>
                            <Text style={styles.bannerSubtitle}>For instant attendance</Text>
                        </View>
                        <View style={styles.bannerArrow}>
                            <Ionicons name="chevron-forward" size={24} color="white" />
                        </View>
                    </Pressable>
                </Animated.View>

                {/* Grid Menu */}
                <View style={styles.gridContainer}>
                    <GridButton
                        icon="book-outline"
                        title="My Courses"
                        subtitle="Manage Class"
                        delay={400}
                    />
                    <GridButton
                        icon="calendar-outline"
                        title="Timetable"
                        subtitle="Weekly Schedule"
                        delay={450}
                    />
                    <GridButton
                        icon="add-circle-outline"
                        title="Create Course"
                        subtitle="New Course"
                        delay={500}
                    />
                    <GridButton
                        icon="stats-chart-outline"
                        title="Report"
                        subtitle="View analytics"
                        delay={550}
                    />
                </View>

            </ScrollView>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#F8F9FB',
    },
    scrollContent: {
        padding: 24,
        paddingTop: 60,
        paddingBottom: 40,
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 30,
    },
    headerTitle: {
        fontSize: 22,
        fontWeight: 'bold',
        color: '#000',
    },
    headerDate: {
        fontSize: 14,
        color: '#666',
        marginTop: 4,
    },
    statsRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: 24,
    },
    card: {
        width: '48%',
        backgroundColor: 'white',
        borderRadius: 16,
        padding: 16,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.05,
        shadowRadius: 8,
        elevation: 3,
        minHeight: 140,
        justifyContent: 'center',
    },
    cardLabel: {
        fontSize: 12,
        color: '#666',
        fontWeight: '600',
    },
    cardValueBig: {
        fontSize: 24,
        fontWeight: 'bold',
        color: '#000',
        marginTop: 4,
    },
    cardValueSmall: {
        fontSize: 14,
        color: '#000',
        fontWeight: '600',
        marginTop: 4,
    },
    circleContainer: {
        alignItems: 'center',
    },
    circleProgress: {
        width: 80,
        height: 80,
        borderRadius: 40,
        borderWidth: 8,
        borderColor: 'green',
        alignItems: 'center',
        justifyContent: 'center',
    },
    circlePercentage: {
        fontSize: 16,
        fontWeight: 'bold',
        color: '#000',
    },
    circleLabel: {
        fontSize: 10,
        color: '#666',
    },
    bannerContainer: {
        marginBottom: 24,
    },
    banner: {
        backgroundColor: '#8B5CF6', // Purple color
        borderRadius: 16,
        padding: 20,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        shadowColor: '#8B5CF6',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 10,
        elevation: 5,
    },
    bannerContent: {
        flex: 1,
    },
    bannerTitle: {
        color: 'white',
        fontSize: 18,
        fontWeight: 'bold',
        marginBottom: 4,
    },
    bannerSubtitle: {
        color: '#E0E7FF', // Light purple
        fontSize: 12,
    },
    bannerArrow: {
        backgroundColor: 'rgba(255,255,255,0.2)',
        padding: 8,
        borderRadius: 20,
    },
    gridContainer: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        justifyContent: 'space-between',
    },
    gridButtonContainer: {
        width: '48%',
        marginBottom: 16,
    },
    gridButton: {
        backgroundColor: 'white',
        borderRadius: 16,
        padding: 16,
        minHeight: 120,
        justifyContent: 'space-between',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.05,
        shadowRadius: 5,
        elevation: 2,
    },
    gridIconWrap: {
        marginBottom: 12,
    },
    gridTitle: {
        fontSize: 16,
        fontWeight: 'bold',
        color: '#333',
        marginBottom: 4,
    },
    gridSubtitle: {
        fontSize: 12,
        color: '#666',
    },
});
