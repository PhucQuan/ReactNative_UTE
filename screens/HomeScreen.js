import React, { useRef, useEffect } from 'react';
import { View, Text, StyleSheet, Image, ScrollView, TouchableOpacity, Linking, Animated, Dimensions } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { StatusBar } from 'expo-status-bar';

const { width } = Dimensions.get('window');

const HomeScreen = () => {
    const fadeAnim = useRef(new Animated.Value(0)).current;
    const slideAnim = useRef(new Animated.Value(50)).current;

    useEffect(() => {
        Animated.parallel([
            Animated.timing(fadeAnim, {
                toValue: 1,
                duration: 1000,
                useNativeDriver: true,
            }),
            Animated.spring(slideAnim, {
                toValue: 0,
                friction: 6,
                useNativeDriver: true,
            })
        ]).start();
    }, []);

    const openBlog = () => {
        Linking.openURL('https://phucquan.github.io/');
    };

    return (
        <View style={styles.mainContainer}>
            <StatusBar style="light" />
            <LinearGradient
                colors={['#0f2027', '#203a43', '#2c5364']}
                style={styles.background}
            />
            
            <SafeAreaView style={styles.safeArea}>
                <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
                    
                    <Animated.View style={[styles.content, { opacity: fadeAnim, transform: [{ translateY: slideAnim }] }]}>
                        
                        {/* Header Badge */}
                        <View style={styles.badgeContainer}>
                            <LinearGradient
                                colors={['#11998e', '#38ef7d']}
                                start={{ x: 0, y: 0 }}
                                end={{ x: 1, y: 1 }}
                                style={styles.statusBadge}
                            >
                                <Text style={styles.statusText}>AVAILABLE FOR WORK</Text>
                            </LinearGradient>
                        </View>

                        {/* Profile Section */}
                        <View style={styles.profileSection}>
                            <View style={styles.imageWrapper}>
                                <LinearGradient
                                    colors={['#00ff9d', '#00b8ff']}
                                    style={styles.imageBorder}
                                >
                                    <Image 
                                        source={require('../assets/images/anhdaidien.jpg')} 
                                        style={styles.profileImage}
                                        resizeMode="cover"
                                    />
                                </LinearGradient>
                            </View>
                            
                            <Text style={styles.name}>Trần Hoàng Phúc Quân</Text>
                            <Text style={styles.role}>Penetration Tester</Text>
                            <Text style={styles.slogan}>Phát Hiện • Khai Thác • Báo Cáo Lỗ Hổng</Text>
                        </View>

                        {/* About Card */}
                        <View style={styles.glassCard}>
                            <View style={styles.cardHeader}>
                                <View style={styles.terminalIcon} />
                                <Text style={styles.cardTitle}>./about_me</Text>
                            </View>
                            <Text style={styles.cardBody}>
                                <Text style={styles.cmd}>$ whoami{"\n"}</Text>
                                Sinh viên chuyên ngành Công Nghệ Phần Mềm. Đam mê săn lỗ hổng bảo mật web và xây dựng các công cụ an ninh mạng.{"\n"}{"\n"}
                                <Text style={styles.cmd}>$ current_goal{"\n"}</Text>
                                Trở thành chuyên gia Pentest và đóng góp cho cộng đồng bảo mật.
                            </Text>
                        </View>

                         {/* Info Grid */}
                         <View style={styles.gridContainer}>
                            <View style={styles.gridItem}>
                                <Text style={styles.gridLabel}>MSSV</Text>
                                <Text style={styles.gridValue}>23110146</Text>
                            </View>
                            <View style={styles.gridItem}>
                                <Text style={styles.gridLabel}>CLASS</Text>
                                <Text style={styles.gridValue}>23110CLCST3</Text>
                            </View>
                        </View>

                        {/* Skills Section */}
                        <Text style={styles.sectionTitle}>Kỹ Năng Chính</Text>
                        <View style={styles.skillsContainer}>
                            {['Web Security', 'Cloud Security', 'Reverse Eng', 'Cryptography', 'Python', 'Linux'].map((skill, index) => (
                                <LinearGradient
                                    key={index}
                                    colors={['rgba(255,255,255,0.1)', 'rgba(255,255,255,0.05)']}
                                    style={styles.skillChip}
                                >
                                    <Text style={styles.skillText}>{skill}</Text>
                                </LinearGradient>
                            ))}
                        </View>

                        {/* CTA Button */}
                        <TouchableOpacity onPress={openBlog} activeOpacity={0.8}>
                            <LinearGradient
                                colors={['#00ff9d', '#00b8ff']}
                                start={{ x: 0, y: 0 }}
                                end={{ x: 1, y: 0 }}
                                style={styles.ctaButton}
                            >
                                <Text style={styles.ctaText}>XEM PORTFOLIO</Text>
                            </LinearGradient>
                        </TouchableOpacity>

                        <Text style={styles.footerLink}>https://phucquan.github.io/</Text>

                    </Animated.View>
                </ScrollView>
            </SafeAreaView>
        </View>
    );
};

const styles = StyleSheet.create({
    mainContainer: {
        flex: 1,
    },
    background: {
        position: 'absolute',
        left: 0,
        right: 0,
        top: 0,
        bottom: 0,
    },
    safeArea: {
        flex: 1,
    },
    scrollContent: {
        padding: 20,
        paddingBottom: 40,
    },
    content: {
        alignItems: 'center',
    },
    badgeContainer: {
        alignSelf: 'flex-end',
        marginBottom: 20,
    },
    statusBadge: {
        paddingHorizontal: 12,
        paddingVertical: 6,
        borderRadius: 20,
    },
    statusText: {
        color: '#fff',
        fontSize: 10,
        fontWeight: 'bold',
        letterSpacing: 1,
    },
    profileSection: {
        alignItems: 'center',
        marginBottom: 30,
    },
    imageWrapper: {
        marginBottom: 20,
        shadowColor: "#00ff9d",
        shadowOffset: { width: 0, height: 10 },
        shadowOpacity: 0.5,
        shadowRadius: 20,
        elevation: 15,
    },
    imageBorder: {
        padding: 3,
        borderRadius: 20, // Rounded rect
    },
    profileImage: {
        width: 160,
        height: 220, // Portrait aspect ratio
        borderRadius: 18,
        backgroundColor: '#1a1a1a',
    },
    name: {
        fontSize: 26,
        fontWeight: 'bold',
        color: '#fff',
        marginBottom: 5,
        textAlign: 'center',
    },
    role: {
        fontSize: 18,
        color: '#00ff9d',
        fontWeight: '600',
        marginBottom: 8,
        letterSpacing: 1,
    },
    slogan: {
        fontSize: 14,
        color: '#b0bec5',
        fontStyle: 'italic',
    },
    glassCard: {
        width: '100%',
        backgroundColor: 'rgba(255, 255, 255, 0.05)',
        borderRadius: 16,
        padding: 20,
        borderWidth: 1,
        borderColor: 'rgba(255, 255, 255, 0.1)',
        marginBottom: 24,
    },
    cardHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 15,
        borderBottomWidth: 1,
        borderBottomColor: 'rgba(255,255,255,0.1)',
        paddingBottom: 10,
    },
    terminalIcon: {
        width: 12,
        height: 12,
        borderRadius: 6,
        backgroundColor: '#ff5f56',
        marginRight: 10,
    },
    cardTitle: {
        color: '#fff',
        fontWeight: 'bold',
        fontFamily: 'monospace',
    },
    cardBody: {
        color: '#d1d5db',
        lineHeight: 22,
    },
    cmd: {
        color: '#00ff9d',
        fontWeight: 'bold',
        fontFamily: 'monospace',
    },
    gridContainer: {
        flexDirection: 'row',
        width: '100%',
        justifyContent: 'space-between',
        marginBottom: 30,
        paddingHorizontal: 10,
    },
    gridItem: {
        alignItems: 'center',
        flex: 1,
    },
    gridLabel: {
        color: '#546e7a',
        fontSize: 12,
        fontWeight: 'bold',
        letterSpacing: 1,
        marginBottom: 5,
    },
    gridValue: {
        color: '#fff',
        fontSize: 18,
        fontWeight: 'bold',
    },
    sectionTitle: {
        alignSelf: 'flex-start',
        color: '#fff',
        fontSize: 18,
        fontWeight: 'bold',
        marginBottom: 15,
        paddingLeft: 5,
    },
    skillsContainer: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        justifyContent: 'flex-start',
        marginBottom: 40,
        gap: 10,
    },
    skillChip: {
        paddingVertical: 8,
        paddingHorizontal: 16,
        borderRadius: 12,
        borderWidth: 1,
        borderColor: 'rgba(255,255,255,0.1)',
    },
    skillText: {
        color: '#e0f2f1',
        fontSize: 13,
        fontWeight: '500',
    },
    ctaButton: {
        width: width * 0.8,
        paddingVertical: 16,
        borderRadius: 30,
        alignItems: 'center',
        marginBottom: 20,
        shadowColor: "#00b8ff",
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 10,
        elevation: 8,
    },
    ctaText: {
        color: '#000',
        fontWeight: 'bold',
        fontSize: 16,
        letterSpacing: 1,
    },
    footerLink: {
        color: 'rgba(255,255,255,0.3)',
        fontSize: 12,
    }
});

export default HomeScreen;
