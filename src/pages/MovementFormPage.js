import React, { useState } from 'react';
import {
    StyleSheet,
    View,
    Text,
    TextInput,
    TouchableOpacity,
    ScrollView,
    KeyboardAvoidingView,
    Platform,
    Alert
} from 'react-native';
import DateTimePicker from '@react-native-community/datetimepicker';
import { COLORS, SPACING, SIZES, SHADOWS } from '../constants/theme';
import { useAuth } from '../context/AuthContext';
import { useMovements } from '../context/MovementContext';
import {
    Calendar,
    User,
    Phone,
    Users,
    MessageSquare,
    CheckSquare,
    Plus,
    Trash2,
    Save,
    ChevronLeft
} from 'lucide-react-native';

const MovementFormPage = ({ navigation }) => {
    const { user } = useAuth();
    const { addMovement } = useMovements();
    const [visitDate, setVisitDate] = useState(new Date());
    const [followUpDate, setFollowUpDate] = useState(new Date());
    const [showVisitPicker, setShowVisitPicker] = useState(false);
    const [showFollowPicker, setShowFollowPicker] = useState(false);

    const [formData, setFormData] = useState({
        customerName: '',
        personMetName: '',
        personMetPhone: '',
        discussionPoints: [''],
        actionPlans: [
            { id: 1, task: 'Follow up call', completed: false },
        ],
        pssrRequired: false,
    });

    const [newActionItem, setNewActionItem] = useState('');

    const onDateChange = (event, selectedDate, type) => {
        if (Platform.OS === 'android') {
            setShowVisitPicker(false);
            setShowFollowPicker(false);
        }

        if (selectedDate) {
            if (type === 'visit') {
                setVisitDate(selectedDate);
            } else {
                setFollowUpDate(selectedDate);
            }
        }
    };

    const addDiscussionPoint = () => {
        setFormData({
            ...formData,
            discussionPoints: [...formData.discussionPoints, '']
        });
    };

    const updateDiscussionPoint = (text, index) => {
        const updatedPoints = [...formData.discussionPoints];
        updatedPoints[index] = text;
        setFormData({ ...formData, discussionPoints: updatedPoints });
    };

    const removeDiscussionPoint = (index) => {
        if (formData.discussionPoints.length === 1) return;
        const updatedPoints = formData.discussionPoints.filter((_, i) => i !== index);
        setFormData({ ...formData, discussionPoints: updatedPoints });
    };

    const toggleActionItem = (id) => {
        const updatedActions = formData.actionPlans.map(item =>
            item.id === id ? { ...item, completed: !item.completed } : item
        );
        setFormData({ ...formData, actionPlans: updatedActions });
    };

    const addActionItem = () => {
        if (!newActionItem.trim()) return;
        setFormData({
            ...formData,
            actionPlans: [
                ...formData.actionPlans,
                { id: Date.now(), task: newActionItem, completed: false }
            ]
        });
        setNewActionItem('');
    };

    const removeActionItem = (id) => {
        const updatedActions = formData.actionPlans.filter(item => item.id !== id);
        setFormData({ ...formData, actionPlans: updatedActions });
    };

    const handleSave = async () => {
        if (!formData.customerName || !formData.personMetName) {
            Alert.alert('Missing Info', 'Please provide Customer Name and Person Met.');
            return;
        }

        try {
            const newEntry = {
                customerName: formData.customerName,
                personMetName: formData.personMetName,
                personMetPhone: formData.personMetPhone,
                visitDate: visitDate.toISOString().split('T')[0], // YYYY-MM-DD
                followUpDate: followUpDate.toISOString().split('T')[0],
                discussionPoints: formData.discussionPoints.filter(p => p.trim() !== ''),
                actionPlans: formData.actionPlans,
                pssrRequired: formData.pssrRequired,
                status: 'Pending',
            };

            await addMovement(newEntry, user.id, user.name);
            Alert.alert('Success', 'Movement record saved successfully!', [
                { text: 'OK', onPress: () => navigation.goBack() }
            ]);
        } catch (error) {
            Alert.alert('Error', 'Failed to save movement record.');
        }
    };

    return (
        <View style={styles.container}>
            <KeyboardAvoidingView 
                style={{ flex: 1 }} 
                behavior={Platform.OS === 'ios' ? 'padding' : undefined}
            >
                <ScrollView contentContainerStyle={styles.scrollContent}>
                    <View style={styles.card}>
                    <Text style={styles.sectionTitle}>Visit Details</Text>

                    <View style={styles.inputGroup}>
                        <Text style={styles.label}>Engineer Visit Date</Text>
                        <TouchableOpacity
                            style={styles.inputWrapper}
                            onPress={() => setShowVisitPicker(true)}
                        >
                            <Calendar size={18} color={COLORS.textSecondary} style={styles.icon} />
                            <Text style={styles.dateDisplay}>{visitDate.toLocaleDateString()}</Text>
                        </TouchableOpacity>
                        {showVisitPicker && (
                            <DateTimePicker
                                value={visitDate}
                                mode="date"
                                display="default"
                                onChange={(e, d) => onDateChange(e, d, 'visit')}
                            />
                        )}
                    </View>

                    <View style={styles.inputGroup}>
                        <Text style={styles.label}>Customer Name</Text>
                        <View style={styles.inputWrapper}>
                            <Users size={18} color={COLORS.textSecondary} style={styles.icon} />
                            <TextInput
                                style={styles.input}
                                value={formData.customerName}
                                onChangeText={(text) => setFormData({ ...formData, customerName: text })}
                                placeholder="Enter customer name"
                            />
                        </View>
                    </View>

                    <View style={styles.row}>
                        <View style={[styles.inputGroup, { flex: 1, marginRight: SPACING.sm }]}>
                            <Text style={styles.label}>Person Met Name</Text>
                            <View style={styles.inputWrapper}>
                                <User size={18} color={COLORS.textSecondary} style={styles.icon} />
                                <TextInput
                                    style={styles.input}
                                    value={formData.personMetName}
                                    onChangeText={(text) => setFormData({ ...formData, personMetName: text })}
                                    placeholder="Name"
                                />
                            </View>
                        </View>
                        <View style={[styles.inputGroup, { flex: 1, marginLeft: SPACING.sm }]}>
                            <Text style={styles.label}>Contact Number</Text>
                            <View style={styles.inputWrapper}>
                                <Phone size={18} color={COLORS.textSecondary} style={styles.icon} />
                                <TextInput
                                    style={styles.input}
                                    value={formData.personMetPhone}
                                    onChangeText={(text) => setFormData({ ...formData, personMetPhone: text })}
                                    placeholder="Number"
                                    keyboardType="phone-pad"
                                />
                            </View>
                        </View>
                    </View>

                    <TouchableOpacity
                        style={styles.checkboxRow}
                        onPress={() => setFormData({ ...formData, pssrRequired: !formData.pssrRequired })}
                    >
                        <CheckSquare
                            size={20}
                            color={formData.pssrRequired ? COLORS.primary : COLORS.border}
                            strokeWidth={formData.pssrRequired ? 3 : 2}
                        />
                        <Text style={styles.checkboxLabel}>PSSR Support Required?</Text>
                    </TouchableOpacity>
                </View>

                <View style={[styles.card, { marginTop: SPACING.md }]}>
                    <View style={styles.cardHeader}>
                        <Text style={styles.sectionTitle}>Discussion Points</Text>
                        <TouchableOpacity onPress={addDiscussionPoint} style={styles.addButton}>
                            <Plus size={16} color={COLORS.primary} />
                            <Text style={styles.addButtonText}>Add</Text>
                        </TouchableOpacity>
                    </View>

                    {formData.discussionPoints.map((point, index) => (
                        <View key={index} style={styles.pointWrapper}>
                            <MessageSquare size={18} color={COLORS.textSecondary} style={[styles.icon, { marginTop: 12 }]} />
                            <TextInput
                                style={[styles.input, styles.textArea]}
                                value={point}
                                onChangeText={(text) => updateDiscussionPoint(text, index)}
                                placeholder={`Point ${index + 1}`}
                                multiline
                            />
                            <TouchableOpacity onPress={() => removeDiscussionPoint(index)} style={styles.removeBtn}>
                                <Trash2 size={18} color={COLORS.error} />
                            </TouchableOpacity>
                        </View>
                    ))}
                </View>

                <View style={[styles.card, { marginTop: SPACING.md }]}>
                    <Text style={styles.sectionTitle}>Action Plan</Text>

                    {formData.actionPlans.map((item) => (
                        <TouchableOpacity
                            key={item.id}
                            style={styles.actionItem}
                            onPress={() => toggleActionItem(item.id)}
                        >
                            <CheckSquare
                                size={22}
                                color={item.completed ? COLORS.success : COLORS.border}
                                strokeWidth={item.completed ? 3 : 2}
                            />
                            <Text style={[styles.actionText, item.completed && styles.actionTextCompleted]}>
                                {item.task}
                            </Text>
                            <TouchableOpacity onPress={() => removeActionItem(item.id)}>
                                <Trash2 size={16} color={COLORS.textSecondary} />
                            </TouchableOpacity>
                        </TouchableOpacity>
                    ))}

                    <View style={styles.addActionWrapper}>
                        <TextInput
                            style={styles.addInput}
                            value={newActionItem}
                            onChangeText={setNewActionItem}
                            placeholder="Add new action..."
                        />
                        <TouchableOpacity onPress={addActionItem} style={styles.smallAddBtn}>
                            <Plus size={20} color={COLORS.white} />
                        </TouchableOpacity>
                    </View>
                </View>

                <View style={[styles.card, { marginTop: SPACING.md }]}>
                    <View style={styles.inputGroup}>
                        <Text style={styles.label}>Tentative Follow-up Date</Text>
                        <TouchableOpacity
                            style={styles.inputWrapper}
                            onPress={() => setShowFollowPicker(true)}
                        >
                            <Calendar size={18} color={COLORS.textSecondary} style={styles.icon} />
                            <Text style={styles.dateDisplay}>{followUpDate.toLocaleDateString()}</Text>
                        </TouchableOpacity>
                        {showFollowPicker && (
                            <DateTimePicker
                                value={followUpDate}
                                mode="date"
                                display="default"
                                onChange={(e, d) => onDateChange(e, d, 'follow')}
                            />
                        )}
                    </View>
                </View>

                <TouchableOpacity style={styles.saveButton} onPress={handleSave}>
                    <Save size={20} color={COLORS.white} />
                    <Text style={styles.saveButtonText}>Save Movement Entry</Text>
                </TouchableOpacity>

                <View style={{ height: 100 }} />
            </ScrollView>
            </KeyboardAvoidingView>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: COLORS.background,
    },
    scrollContent: {
        padding: SPACING.md,
    },
    card: {
        backgroundColor: COLORS.white,
        borderRadius: SIZES.radius,
        padding: SIZES.padding,
        ...SHADOWS.light,
    },
    cardHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: SPACING.md,
    },
    sectionTitle: {
        fontSize: 18,
        fontWeight: '700',
        color: COLORS.primary,
        marginBottom: SPACING.md,
    },
    checkboxRow: {
        flexDirection: 'row',
        alignItems: 'center',
        marginTop: SPACING.md,
        paddingVertical: 8,
        gap: 10,
    },
    checkboxLabel: {
        fontSize: 15,
        fontWeight: '600',
        color: COLORS.text,
    },
    inputGroup: {
        marginBottom: SPACING.md,
    },
    label: {
        fontSize: 14,
        fontWeight: '600',
        color: COLORS.textSecondary,
        marginBottom: 6,
    },
    inputWrapper: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#F1F5F9',
        borderRadius: SIZES.radiusSm,
        paddingHorizontal: SPACING.sm,
        borderWidth: 1,
        borderColor: COLORS.border,
        height: 45,
    },
    icon: {
        marginRight: 10,
    },
    input: {
        flex: 1,
        height: 45,
        fontSize: 15,
        color: COLORS.text,
    },
    dateDisplay: {
        flex: 1,
        fontSize: 15,
        color: COLORS.text,
    },
    row: {
        flexDirection: 'row',
    },
    addButton: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#E0F2FE',
        paddingHorizontal: 12,
        paddingVertical: 6,
        borderRadius: 20,
        gap: 4,
    },
    addButtonText: {
        fontSize: 12,
        fontWeight: '700',
        color: COLORS.primary,
    },
    pointWrapper: {
        flexDirection: 'row',
        alignItems: 'flex-start',
        backgroundColor: '#F8FAFC',
        borderRadius: SIZES.radiusSm,
        paddingHorizontal: SPACING.sm,
        marginBottom: SPACING.sm,
        borderWidth: 1,
        borderColor: COLORS.border,
    },
    textArea: {
        height: 'auto',
        minHeight: 45,
        paddingTop: 12,
        paddingBottom: 12,
    },
    removeBtn: {
        padding: 12,
    },
    actionItem: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: 12,
        borderBottomWidth: 1,
        borderBottomColor: '#F1F5F9',
    },
    actionText: {
        flex: 1,
        fontSize: 15,
        color: COLORS.text,
        marginLeft: 12,
    },
    actionTextCompleted: {
        textDecorationLine: 'line-through',
        color: COLORS.textSecondary,
    },
    addActionWrapper: {
        flexDirection: 'row',
        alignItems: 'center',
        marginTop: SPACING.md,
        backgroundColor: '#F8FAFC',
        borderRadius: SIZES.radiusSm,
        paddingLeft: SPACING.md,
        borderWidth: 1,
        borderColor: COLORS.border,
        overflow: 'hidden',
    },
    addInput: {
        flex: 1,
        height: 45,
        fontSize: 14,
    },
    smallAddBtn: {
        backgroundColor: COLORS.primary,
        height: 45,
        width: 45,
        justifyContent: 'center',
        alignItems: 'center',
    },
    saveButton: {
        backgroundColor: COLORS.primary,
        flexDirection: 'row',
        height: 55,
        borderRadius: SIZES.radius,
        justifyContent: 'center',
        alignItems: 'center',
        marginTop: SPACING.lg,
        gap: 10,
        ...SHADOWS.medium,
    },
    saveButtonText: {
        color: COLORS.white,
        fontSize: 18,
        fontWeight: '700',
    },
});

export default MovementFormPage;
