import { CameraView, useCameraPermissions } from 'expo-camera';
import { Stack, useRouter } from 'expo-router';
import { useState } from 'react';
import { StyleSheet, Text, TouchableOpacity, View, Dimensions, StatusBar, Platform } from 'react-native';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';

const { width } = Dimensions.get('window');
const SCAN_FRAME_SIZE = width * 0.65;

export default function Scanner() {
    const [permission, requestPermission] = useCameraPermissions();
    const router = useRouter();
    const [scanned, setScanned] = useState(false);
    const [flashMode, setFlashMode] = useState(false);

    // Function to handle barcode scan
    const handleBarCodeScanned = ({ type, data }) => {
        if (scanned) return;
        setScanned(true);
        // You can navigate or perform actions here
        router.push({ pathname: '/result', params: { data } }); // Ensure you have this route or change to alert for testing
        // reset scan state after navigation or action if needed, usually managed by mounting/unmounting
        // For now, we assume navigation happens. If staying on page:
        setTimeout(() => setScanned(false), 2000);
    };

    if (!permission) {
        // Camera permissions are still loading.
        return <View style={styles.container} />;
    }

    if (!permission.granted) {
        // Camera permissions are not granted yet.
        return (
            <View style={styles.container}>
                <Text style={styles.message}>We need your permission to show the camera</Text>
                <TouchableOpacity style={styles.permissionButton} onPress={requestPermission}>
                    <Text style={styles.permissionButtonText}>Grant Permission</Text>
                </TouchableOpacity>
            </View>
        );
    }

    return (
        <View style={styles.container}>
            <Stack.Screen options={{ headerShown: false, headerTitle: "" }} />
            <StatusBar barStyle="light-content" backgroundColor="transparent" translucent />

            <CameraView
                style={StyleSheet.absoluteFillObject}
                facing="back"
                enableTorch={flashMode}
                onBarcodeScanned={scanned ? undefined : handleBarCodeScanned}
                barcodeScannerSettings={{
                    barcodeTypes: ["qr"],
                }}
            >
                <View style={styles.overlay}>
                    {/* Header */}
                    <View style={styles.header}>
                        <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
                            <Ionicons name="arrow-back" size={28} color="white" />
                        </TouchableOpacity>
                        <Text style={styles.headerTitle}>Mark Attendance</Text>
                        <View style={{ width: 28, height: 28 }} />
                    </View>

                    {/* Top Section Content */}
                    <View style={styles.topContent}>
                        <Text style={styles.scanTitle}>Scan QR Code</Text>
                        <Text style={styles.scanInstruction}>Position the QR code inside the frame.</Text>
                    </View>

                    {/* Scanner Frame Area */}
                    <View style={styles.scannerContainer}>
                        {/* Frame Markers */}
                        <View style={styles.frame}>
                            <View style={[styles.corner, styles.topLeft]} />
                            <View style={[styles.corner, styles.topRight]} />
                            <View style={[styles.corner, styles.bottomLeft]} />
                            <View style={[styles.corner, styles.bottomRight]} />
                        </View>
                    </View>

                    {/* Bottom Section */}
                    <View style={styles.bottomContent}>
                        <TouchableOpacity
                            style={styles.flashButton}
                            onPress={() => setFlashMode(!flashMode)}
                        >
                            <MaterialCommunityIcons
                                name={flashMode ? "flashlight" : "flashlight-off"}
                                size={24}
                                color="white"
                            />
                            <Text style={styles.flashButtonText}>Turn on Flash</Text>
                        </TouchableOpacity>
                    </View>
                </View>
            </CameraView>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#000',
    },
    message: {
        textAlign: 'center',
        paddingBottom: 10,
        color: 'white',
        fontSize: 16,
    },
    permissionButton: {
        alignSelf: 'center',
        backgroundColor: '#0a7ea4',
        paddingVertical: 12,
        paddingHorizontal: 24,
        borderRadius: 8,
    },
    permissionButtonText: {
        color: 'white',
        fontSize: 16,
        fontWeight: 'bold',
    },
    overlay: {
        flex: 1,
        backgroundColor: 'rgba(0,0,0,0.5)', // Adds the dark overlay to the whole camera view
        justifyContent: 'space-between',
        paddingVertical: 40,
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingHorizontal: 20,
        marginTop: Platform.OS === 'android' ? 30 : 10,
    },
    backButton: {
        padding: 5,
    },
    headerTitle: {
        color: 'white',
        fontSize: 20,
        fontWeight: '600',
    },
    topContent: {
        alignItems: 'center',
        marginTop: 20,
    },
    scanTitle: {
        color: 'white',
        fontSize: 24,
        fontWeight: 'bold',
        marginBottom: 8,
    },
    scanInstruction: {
        color: 'white',
        fontSize: 16,
        textAlign: 'center',
        opacity: 0.9,
    },
    scannerContainer: {
        alignItems: 'center',
        justifyContent: 'center',
        flex: 1, // Take available space to center vertically between top and bottom
    },
    frame: {
        width: SCAN_FRAME_SIZE,
        height: SCAN_FRAME_SIZE,
        position: 'relative',
    },
    corner: {
        position: 'absolute',
        width: 40,
        height: 40,
        borderColor: 'black', // Dark corners as per reference or change to 'white'
        borderWidth: 2,
    },
    topLeft: {
        top: 0,
        left: 0,
        borderBottomWidth: 0,
        borderRightWidth: 0,
    },
    topRight: {
        top: 0,
        right: 0,
        borderBottomWidth: 0,
        borderLeftWidth: 0,
    },
    bottomLeft: {
        bottom: 0,
        left: 0,
        borderTopWidth: 0,
        borderRightWidth: 0,
    },
    bottomRight: {
        bottom: 0,
        right: 0,
        borderTopWidth: 0,
        borderLeftWidth: 0,
    },
    bottomContent: {
        alignItems: 'center',
        marginBottom: 30,
    },
    flashButton: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: 'rgba(255,255,255,0.2)', // Semi-transparent grey
        paddingVertical: 14,
        paddingHorizontal: 30,
        borderRadius: 30,
    },
    flashButtonText: {
        color: 'white',
        fontSize: 18,
        fontWeight: '600',
        marginLeft: 10,
    },
});
