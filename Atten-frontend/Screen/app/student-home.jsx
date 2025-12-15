import React from 'react';
import { View, Text, StyleSheet, Pressable, ScrollView, Dimensions } from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import Animated, { FadeInDown } from 'react-native-reanimated';

const { width } = Dimensions.get('window');

export default function StudentHome() {
    const router = useRouter();

    const ActionButton = ({ icon, title, onPress, delay }) => (
        <Animated.View entering={FadeInDown.delay(delay).springify()}>
            <Pressable style={styles.actionButton} onPress={onPress}>
                <View style={styles.actionIcon}>
                    <Ionicons name={icon} size={24} color="black" />
                </View>
                <Text style={styles.actionText}>{title}</Text>
            </Pressable>
        </Animated.View>
    );

    return (
        <View style={styles.container}>
            <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>

                {/* Header */}
                <Animated.View entering={FadeInDown.duration(500)} style={styles.header}>
                    <View>
                        <Text style={styles.headerTitle}>{"\n"}Hi, Student Name</Text>
                        <Text style={styles.headerDate}>Monday, Nov 1</Text>
                    </View>
                    <Pressable onPress={() => router.push('/profile')}>
                        <Ionicons name="person-circle-outline" size={48} color="black" />
                    </Pressable>
                </Animated.View>

                {/* Top Cards Row */}
                <View style={styles.statsRow}>
                    {/* Next Class Card */}
                    <Animated.View entering={FadeInDown.delay(100).springify()} style={styles.card}>
                        <Ionicons name="time-outline" size={24} color="black" style={{ marginBottom: 8 }} />
                        <Text style={styles.cardLabel}>Next Class</Text>
                        <Text style={styles.cardValueBig}>AM1011</Text>
                        <Text style={styles.cardValueSmall}>09:00 AM</Text>
                    </Animated.View>

                    {/* Attendance Card */}
                    <Animated.View entering={FadeInDown.delay(200).springify()} style={styles.card}>
                        <Text style={[styles.cardLabel, { marginBottom: 8 }]}>Overall Attendance</Text>
                        <View style={styles.circleContainer}>
                            <View style={styles.circleProgress}>
                                <Text style={styles.circlePercentage}>100%</Text>
                                <Text style={styles.circleLabel}>Present</Text>
                            </View>
                        </View>
                    </Animated.View>
                </View>

                {/* Action Buttons List */}
                <View style={styles.actionsList}>
                    <ActionButton
                        icon="calendar-outline"
                        title="My Timetable"
                        delay={300}
                        onPress={() => { }}
                    />

                    <ActionButton
                        icon="checkbox-outline"
                        title="Take Attendance"
                        delay={400}
                        onPress={() => router.push('/scanner')}
                    />

                    <ActionButton
                        icon="stats-chart-outline"
                        title="Attendance Report"
                        delay={500}
                        onPress={() => { }}
                    />
                </View>

                {/* Bottom Floating-ish Button */}
                <Animated.View entering={FadeInDown.delay(600).springify()} style={styles.bottomSection}>
                    <Pressable style={styles.plusButton}>
                        <Ionicons name="add" size={32} color="white" />
                    </Pressable>
                    <Text style={styles.enterCourseText}>Enter Course</Text>
                </Animated.View>

            </ScrollView>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#F8F9FB', // Light gray background
    },
    scrollContent: {
        padding: 24,
        paddingTop: 60,
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 30,
    },
    headerTitle: {
        fontSize: 24,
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
        marginBottom: 30,
    },
    card: {
        width: '48%',
        backgroundColor: 'white',
        borderRadius: 16,
        padding: 16,
        // Shadow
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
        marginTop: 0,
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
    actionsList: {
        gap: 16,
        marginBottom: 40,
    },
    actionButton: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: 'white',
        padding: 16,
        borderRadius: 12,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.05,
        shadowRadius: 5,
        elevation: 2,
    },
    actionIcon: {
        marginRight: 16,
    },
    actionText: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#333',
    },
    bottomSection: {
        alignItems: 'center',
        marginTop: 20,
    },
    plusButton: {
        width: 60,
        height: 60,
        borderRadius: 30,
        backgroundColor: 'black',
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: 8,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 8,
        elevation: 5,
    },
    enterCourseText: {
        fontSize: 14,
        color: '#333',
        fontWeight: '500',
    },
});
