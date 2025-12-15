import React from 'react';
import { StyleSheet, Text, View, Pressable, Dimensions, Image } from "react-native";
import { useRouter } from "expo-router";
import { Ionicons } from '@expo/vector-icons';
import Animated, { FadeInDown, FadeInUp, useSharedValue, useAnimatedStyle, withSpring } from 'react-native-reanimated';

const { width } = Dimensions.get('window');

// Reusable animated card component
const RoleCard = ({ title, icon, route, color, delay, router }) => {
  const scale = useSharedValue(1);

  const animatedStyle = useAnimatedStyle(() => {
    return {
      transform: [{ scale: scale.value }],
    };
  });

  const onPressIn = () => {
    scale.value = withSpring(0.95);
  };

  const onPressOut = () => {
    scale.value = withSpring(1);
  };

  return (
    <Animated.View entering={FadeInUp.delay(delay).springify()} style={[styles.cardContainer]}>
      <Pressable
        style={[styles.card, { borderLeftColor: color }]}
        onPress={() => router.push(route)}
        onPressIn={onPressIn}
        onPressOut={onPressOut}
      >
        <Animated.View style={[styles.cardContent, animatedStyle]}>
          <View style={[styles.iconContainer, { backgroundColor: `${color}15` }]}>
            <Ionicons name={icon} size={32} color={color} />
          </View>
          <View style={styles.textContainer}>
            <Text style={styles.roleTitle}>{title}</Text>
            <Text style={styles.roleSubtitle}>Tap to login as {title.toLowerCase()}</Text>
          </View>
          <Ionicons name="chevron-forward" size={24} color="#D1D5DB" />
        </Animated.View>
      </Pressable>
    </Animated.View>
  );
};

export default function Index() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      {/* Background Shapes */}
      <View style={styles.circle1} />
      <View style={styles.circle2} />

      <View style={styles.content}>

        {/* Brand Header */}
        <Animated.View entering={FadeInDown.duration(800)} style={styles.header}>
          <View style={styles.logoContainer}>
            <Ionicons name="qr-code-outline" size={48} color="white" />
          </View>
          <Text style={styles.appName}>Atten App</Text>
          <Text style={styles.tagline}>Smart Attendance, Simplified.</Text>
        </Animated.View>

        {/* Selection Area */}
        <View style={styles.selectionArea}>
          <Text style={styles.selectLabel}>Select your role to continue</Text>

          <RoleCard
            title="Student"
            icon="school"
            route="/student-home"
            color="#4F46E5" // Indigo
            delay={200}
            router={router}
          />

          <RoleCard
            title="Lecturer"
            icon="briefcase"
            route="/lecturer-home"
            color="#EA580C" // Orange
            delay={400}
            router={router}
          />
        </View>

        {/* Footer */}
        <Animated.View entering={FadeInUp.delay(600)} style={styles.footer}>
          <Text style={styles.footerText}>v1.0.0 • Powered by Expo</Text>
        </Animated.View>

      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F9FAFB',
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },
  circle1: {
    position: 'absolute',
    top: -100,
    left: -50,
    width: 300,
    height: 300,
    borderRadius: 150,
    backgroundColor: '#3B82F6', // Blue
    opacity: 0.1,
  },
  circle2: {
    position: 'absolute',
    bottom: -50,
    right: -50,
    width: 200,
    height: 200,
    borderRadius: 100,
    backgroundColor: '#8B5CF6', // Purple
    opacity: 0.1,
  },
  content: {
    width: '100%',
    paddingHorizontal: 24,
    alignItems: 'center',
    flex: 1,
    justifyContent: 'center',
  },
  header: {
    alignItems: 'center',
    marginBottom: 60,
  },
  logoContainer: {
    width: 100,
    height: 100,
    backgroundColor: '#2563EB',
    borderRadius: 30,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 20,
    shadowColor: '#2563EB',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.3,
    shadowRadius: 15,
    elevation: 10,
    transform: [{ rotate: '-10deg' }],
  },
  appName: {
    fontSize: 40,
    fontWeight: '800',
    color: '#1F2937',
    letterSpacing: -1,
  },
  tagline: {
    fontSize: 16,
    color: '#6B7280',
    marginTop: 8,
  },
  selectionArea: {
    width: '100%',
    marginBottom: 20,
  },
  selectLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: '#9CA3AF',
    marginBottom: 16,
    marginLeft: 4,
    textTransform: 'uppercase',
  },
  cardContainer: {
    marginBottom: 16,
  },
  card: {
    backgroundColor: 'white',
    borderRadius: 16,
    borderLeftWidth: 6,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 2,
    overflow: 'hidden',
  },
  cardContent: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 20,
  },
  iconContainer: {
    width: 56,
    height: 56,
    borderRadius: 28,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 16,
  },
  textContainer: {
    flex: 1,
  },
  roleTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#374151',
    marginBottom: 2,
  },
  roleSubtitle: {
    fontSize: 13,
    color: '#9CA3AF',
  },
  footer: {
    position: 'absolute',
    bottom: 30,
  },
  footerText: {
    color: '#D1D5DB',
    fontSize: 12,
  },
});
