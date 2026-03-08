import React, { useState } from 'react';
import { View, Text, TouchableOpacity, ScrollView, StyleSheet, Alert, ActivityIndicator, Platform, Modal } from 'react-native';
import { useAccounts } from '../../context/AccountContext';
import { API_URL } from '../../constants/config';

const ServiceCard = ({ emoji, title, desc, onPress, accent, disabled }) => (
    <TouchableOpacity
        style={[styles.card, disabled && { opacity: 0.6 }]}
        onPress={onPress}
        activeOpacity={0.85}
        disabled={disabled}
    >
        <View style={[styles.cardIcon, { backgroundColor: accent + '20' }]}>
            <Text style={styles.cardEmoji}>{emoji}</Text>
        </View>
        <View style={styles.cardBody}>
            <Text style={styles.cardTitle}>{title}</Text>
            <Text style={styles.cardDesc}>{desc}</Text>
        </View>
        {disabled ? (
            <ActivityIndicator size="small" color={accent} style={{ marginRight: 8 }} />
        ) : (
            <Text style={styles.cardArrow}>→</Text>
        )}
    </TouchableOpacity>
);

const CitizenHomeScreen = ({ navigation }) => {
    const { activeAccount } = useAccounts();
    const user = activeAccount?.user;
    const displayName = user?.name || 'Citizen';
    const [isCheckingEligibility, setIsCheckingEligibility] = useState(false);

    // Custom Modal State
    const [alertModal, setAlertModal] = useState({
        visible: false,
        title: '',
        message: '',
        isError: false,
        onConfirm: null,
        confirmText: 'OK',
        showCancel: false
    });

    const showCustomAlert = (title, message, isError = false, onConfirm = null, confirmText = 'OK', showCancel = false) => {
        setAlertModal({
            visible: true,
            title,
            message,
            isError,
            onConfirm,
            confirmText,
            showCancel
        });
    };

    const handleNewRegistration = async () => {
        if (!user?.mobile && !user?.email) {
            showCustomAlert('Error', 'Contact information not found for your account. Please log in again.', true);
            return;
        }

        const identityParam = user?.mobile || user?.email;

        setIsCheckingEligibility(true);
        try {
            const url = `${API_URL || 'http://localhost:5000'}/api/registration/check-eligibility?mobile=${identityParam}`;
            const req = await fetch(url);

            if (!req.ok && req.status !== 400 && req.status !== 500) {
                throw new Error(`HTTP error! status: ${req.status}`);
            }

            const res = await req.json();

            if (res.eligible === false) {
                showCustomAlert('Registration Blocked', res.reason || 'You are not eligible for a new registration.', true);
            } else if (res.eligible === true) {
                navigation.navigate('Register');
            } else {
                showCustomAlert('Error', res.error || 'Failed to verify eligibility. Please try again.', true);
            }
        } catch (e) {
            console.error("Eligibility Check Error:", e);
            showCustomAlert(
                'Network Error',
                'Unable to contact server to check eligibility. Would you like to proceed anyway?',
                true,
                () => navigation.navigate('Register'),
                'Proceed',
                true
            );
        } finally {
            setIsCheckingEligibility(false);
        }
    };

    return (
        <ScrollView style={styles.container} contentContainerStyle={styles.content}>
            <Text style={styles.greeting}>Good to see you,</Text>
            <Text style={styles.name}>{displayName} 👋</Text>

            <Text style={styles.sectionLabel}>Voter Services</Text>

            <ServiceCard
                emoji="📝"
                title="New Voter Registration"
                desc="Enroll as a new voter or update your demographic details"
                accent="#2563EB"
                onPress={handleNewRegistration}
                disabled={isCheckingEligibility}
            />
            <ServiceCard
                emoji="🔍"
                title="Track Application Status"
                desc="Check the approval status of your registration"
                accent="#16A34A"
                onPress={() => navigation.navigate('TrackStatus')}
            />

            <Text style={styles.sectionLabel}>Quick Info</Text>
            <View style={styles.infoRow}>
                <View style={[styles.infoCard, { backgroundColor: '#EFF6FF' }]}>
                    <Text style={styles.infoEmoji}>🗓️</Text>
                    <Text style={styles.infoValue}>2026</Text>
                    <Text style={styles.infoLabel}>Election Year</Text>
                </View>
                <View style={[styles.infoCard, { backgroundColor: '#F0FDF4' }]}>
                    <Text style={styles.infoEmoji}>✅</Text>
                    <Text style={styles.infoValue}>Open</Text>
                    <Text style={styles.infoLabel}>Registration</Text>
                </View>
                <View style={[styles.infoCard, { backgroundColor: '#FFF7ED' }]}>
                    <Text style={styles.infoEmoji}>🔒</Text>
                    <Text style={styles.infoValue}>Secure</Text>
                    <Text style={styles.infoLabel}>Encrypted</Text>
                </View>
            </View>

            {/* Custom Alert Modal */}
            <Modal
                visible={alertModal.visible}
                transparent={true}
                animationType="fade"
                onRequestClose={() => setAlertModal({ ...alertModal, visible: false })}
            >
                <View style={styles.modalOverlay}>
                    <View style={styles.modalContent}>
                        <View style={[styles.modalIconContainer, { backgroundColor: alertModal.isError ? '#FEF2F2' : '#EFF6FF' }]}>
                            <Text style={styles.modalIcon}>{alertModal.isError ? '⚠️' : 'ℹ️'}</Text>
                        </View>
                        <Text style={styles.modalTitle}>{alertModal.title}</Text>
                        <Text style={styles.modalMessage}>{alertModal.message}</Text>

                        <View style={styles.modalButtons}>
                            {alertModal.showCancel && (
                                <TouchableOpacity
                                    style={styles.modalCancelBtn}
                                    onPress={() => setAlertModal({ ...alertModal, visible: false })}
                                >
                                    <Text style={styles.modalCancelText}>Cancel</Text>
                                </TouchableOpacity>
                            )}
                            <TouchableOpacity
                                style={[styles.modalConfirmBtn, { backgroundColor: alertModal.isError ? '#EF4444' : '#2563EB' }]}
                                onPress={() => {
                                    setAlertModal({ ...alertModal, visible: false });
                                    if (alertModal.onConfirm) alertModal.onConfirm();
                                }}
                            >
                                <Text style={styles.modalConfirmText}>{alertModal.confirmText}</Text>
                            </TouchableOpacity>
                        </View>
                    </View>
                </View>
            </Modal>
        </ScrollView>
    );
};

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: '#F8FAFC' },
    content: { padding: 20, paddingBottom: 40 },
    greeting: { fontSize: 14, color: '#94A3B8', fontWeight: '600', marginTop: 8 },
    name: { fontSize: 24, fontWeight: '800', color: '#1E293B', marginBottom: 24 },
    sectionLabel: { fontSize: 12, fontWeight: '700', color: '#94A3B8', textTransform: 'uppercase', letterSpacing: 0.8, marginBottom: 12, marginTop: 4 },
    card: { backgroundColor: '#fff', borderRadius: 16, padding: 16, flexDirection: 'row', alignItems: 'center', gap: 14, marginBottom: 12, shadowColor: '#000', shadowOpacity: 0.05, shadowRadius: 8, elevation: 2 },
    cardIcon: { width: 52, height: 52, borderRadius: 14, alignItems: 'center', justifyContent: 'center' },
    cardEmoji: { fontSize: 24 },
    cardBody: { flex: 1 },
    cardTitle: { fontSize: 15, fontWeight: '700', color: '#1E293B', marginBottom: 2 },
    cardDesc: { fontSize: 12, color: '#64748B', lineHeight: 16 },
    cardArrow: { fontSize: 18, color: '#CBD5E1' },
    infoRow: { flexDirection: 'row', gap: 10, marginTop: 4 },
    infoCard: { flex: 1, borderRadius: 14, padding: 14, alignItems: 'center', gap: 4 },
    infoEmoji: { fontSize: 22 },
    infoValue: { fontSize: 14, fontWeight: '800', color: '#1E293B' },
    infoLabel: { fontSize: 10, color: '#64748B', fontWeight: '600', textAlign: 'center' },

    // Modal Styles
    modalOverlay: { flex: 1, backgroundColor: 'rgba(15, 23, 42, 0.6)', justifyContent: 'center', alignItems: 'center', padding: 20 },
    modalContent: { backgroundColor: '#fff', borderRadius: 24, padding: 24, width: '100%', maxWidth: 360, alignItems: 'center', shadowColor: '#000', shadowOffset: { width: 0, height: 8 }, shadowOpacity: 0.15, shadowRadius: 24, elevation: 10 },
    modalIconContainer: { width: 64, height: 64, borderRadius: 32, justifyContent: 'center', alignItems: 'center', marginBottom: 16 },
    modalIcon: { fontSize: 32 },
    modalTitle: { fontSize: 22, fontWeight: '800', color: '#1E293B', marginBottom: 8, textAlign: 'center' },
    modalMessage: { fontSize: 16, color: '#64748B', textAlign: 'center', marginBottom: 28, lineHeight: 22 },
    modalButtons: { flexDirection: 'row', gap: 12, width: '100%' },
    modalCancelBtn: { flex: 1, paddingVertical: 14, borderRadius: 14, backgroundColor: '#F1F5F9', alignItems: 'center' },
    modalCancelText: { fontSize: 16, fontWeight: '700', color: '#64748B' },
    modalConfirmBtn: { flex: 1, paddingVertical: 14, borderRadius: 14, alignItems: 'center', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.3, shadowRadius: 8, elevation: 4 },
    modalConfirmText: { fontSize: 16, fontWeight: '700', color: '#fff' }
});

export default CitizenHomeScreen;
