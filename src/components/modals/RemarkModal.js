import React from 'react';
import { View, Text, TextInput, TouchableOpacity, Modal, StyleSheet } from 'react-native';
import { COLORS, SIZES } from '../../constants/theme';

const RemarkModal = ({ visible, onClose, remarkText, setRemarkText, onSave }) => {
    return (
        <Modal
            animationType="slide"
            transparent={true}
            visible={visible}
            onRequestClose={onClose}
        >
            <View style={styles.modalOverlay}>
                <View style={styles.modalContent}>
                    <Text style={styles.modalTitle}>Admin Remark</Text>
                    <TextInput
                        style={styles.remarkInput}
                        placeholder="Enter your remarks here..."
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
                            <Text style={styles.cancelBtnText}>Cancel</Text>
                        </TouchableOpacity>
                        <TouchableOpacity style={styles.saveBtn} onPress={onSave}>
                            <Text style={styles.saveBtnText}>Save Remark</Text>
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
        backgroundColor: COLORS.white,
        borderRadius: SIZES.radiusLg,
        padding: SIZES.padding,
    },
    modalTitle: {
        fontSize: 20,
        fontWeight: '800',
        color: COLORS.text,
        marginBottom: 5,
    },
    remarkInput: {
        backgroundColor: '#F8FAFC',
        borderRadius: SIZES.radiusSm,
        borderWidth: 1,
        borderColor: COLORS.border,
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
        color: COLORS.textSecondary,
        fontWeight: '600',
    },
    saveBtn: {
        backgroundColor: COLORS.primary,
        paddingVertical: 10,
        paddingHorizontal: 20,
        borderRadius: 8,
    },
    saveBtnText: {
        color: COLORS.white,
        fontWeight: '700',
    },
});

export default RemarkModal;
