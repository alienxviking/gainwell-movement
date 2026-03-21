import React from 'react';
import { View, Text, TextInput, TouchableOpacity, Modal, StyleSheet } from 'react-native';
import { useTheme } from '../../context/ThemeContext';

const RemarkModal = ({ visible, onClose, remarkText, setRemarkText, onSave }) => {
    const { colors, spacing, shadows, sizes } = useTheme();
    return (
        <Modal
            animationType="slide"
            transparent={true}
            visible={visible}
            onRequestClose={onClose}
        >
            <View style={styles.modalOverlay}>
                <View style={[styles.modalContent, { backgroundColor: colors.surface, borderRadius: sizes.radiusLg, padding: spacing.lg }]}>
                    <Text style={[styles.modalTitle, { color: colors.text }]}>Admin Remark</Text>
                    <TextInput
                        style={[styles.remarkInput, { 
                            backgroundColor: colors.inputBackground, 
                            color: colors.text,
                            borderColor: colors.border
                        }]}
                        placeholder="Enter your remarks here..."
                        placeholderTextColor={colors.textSecondary}
                        multiline
                        numberOfLines={4}
                        value={remarkText}
                        onChangeText={setRemarkText}
                    />

                    <View style={styles.modalActions}>
                        <TouchableOpacity
                            style={styles.cancelBtn}
                            onPress={onClose}
                        >
                            <Text style={[styles.cancelBtnText, { color: colors.textSecondary }]}>Cancel</Text>
                        </TouchableOpacity>
                        <TouchableOpacity style={[styles.saveBtn, { backgroundColor: colors.primary }]} onPress={onSave}>
                            <Text style={[styles.saveBtnText, { color: colors.white }]}>Save Remark</Text>
                        </TouchableOpacity>
                    </View>
                </View>
            </View>
        </Modal>
    );
};

const styles = StyleSheet.create({
    modalOverlay: {
        flex: 1,
        backgroundColor: 'rgba(0,0,0,0.5)',
        justifyContent: 'center',
        padding: 20,
    },
    modalContent: {
        borderRadius: 24,
    },
    modalTitle: {
        fontSize: 20,
        fontWeight: '800',
        marginBottom: 5,
    },
    remarkInput: {
        borderRadius: 12,
        borderWidth: 1,
        padding: 15,
        height: 120,
        textAlignVertical: 'top',
        fontSize: 15,
        marginTop: 15,
    },
    modalActions: {
        flexDirection: 'row',
        justifyContent: 'flex-end',
        marginTop: 20,
        gap: 12,
    },
    cancelBtn: {
        paddingVertical: 10,
        paddingHorizontal: 20,
    },
    cancelBtnText: {
        fontWeight: '600',
    },
    saveBtn: {
        paddingVertical: 10,
        paddingHorizontal: 20,
        borderRadius: 8,
    },
    saveBtnText: {
        fontWeight: '700',
    },
});

export default RemarkModal;
