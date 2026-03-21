import CustomAlert from '../components/CustomAlert';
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
    Square,
    Plus,
    Trash2,
    Save,
    ArrowLeft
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
        if (formData.discussionPoints.length === 1) {
            setFormData({ ...formData, discussionPoints: [''] });
            return;
        }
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
            CustomAlert.alert('Missing Info', 'Please provide Customer Name and Person Met.');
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
            CustomAlert.alert('Success', 'Movement record saved successfully!', [
                { text: 'OK', onPress: () => navigation.goBack() }
            ]);
        } catch (error) {
            CustomAlert.alert('Error', 'Failed to save movement record.');
        }
    };

    return (
        <View style={styles.container}>
            <View style={styles.header}>
                <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton} activeOpacity={0.7}>
                    <ArrowLeft color={COLORS.text} size={24} />
                </TouchableOpacity>
                <Text style={styles.headerTitle}>New Movement</Text>
                <View style={{ width: 44 }} />
            </View>

            <KeyboardAvoidingView 
                style={{ flex: 1 }} 
                behavior={Platform.OS === 'ios' ? 'padding' : undefined}
            >
                <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
                    
                    <View style={styles.section}>
                        <Text style={styles.sectionTitle}>Visit Details</Text>

                        <View style={styles.inputGroup}>
                            <Text style={styles.label}>Engineer Visit Date</Text>
                            <TouchableOpacity
                                style={styles.inputWrapper}
                                onPress={() => setShowVisitPicker(true)}
                                activeOpacity={0.7}
                            >
                                <Calendar size={20} color={COLORS.textSecondary} style={styles.icon} />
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
                                <Users size={20} color={COLORS.textSecondary} style={styles.icon} />
                                <TextInput
                                    style={styles.input}
                                    value={formData.customerName}
                                    onChangeText={(text) => setFormData({ ...formData, customerName: text })}
                                    placeholder="Enter customer name"
                                    placeholderTextColor={COLORS.textSecondary}
                                />
                            </View>
                        </View>

                        <View style={styles.row}>
                            <View style={[styles.inputGroup, { flex: 1, marginRight: SPACING.sm }]}>
                                <Text style={styles.label}>Person Met</Text>
                                <View style={styles.inputWrapper}>
                                    <User size={20} color={COLORS.textSecondary} style={styles.icon} />
                                    <TextInput
                                        style={styles.input}
                                        value={formData.personMetName}
                                        onChangeText={(text) => setFormData({ ...formData, personMetName: text })}
                                        placeholder="Name"
                                        placeholderTextColor={COLORS.textSecondary}
                                    />
                                </View>
                            </View>
                            <View style={[styles.inputGroup, { flex: 1, marginLeft: SPACING.sm }]}>
                                <Text style={styles.label}>Contact</Text>
                                <View style={styles.inputWrapper}>
                                    <Phone size={20} color={COLORS.textSecondary} style={styles.icon} />
                                    <TextInput
                                        style={styles.input}
                                        value={formData.personMetPhone}
                                        onChangeText={(text) => setFormData({ ...formData, personMetPhone: text })}
                                        placeholder="Number"
                                        placeholderTextColor={COLORS.textSecondary}
                                        keyboardType="phone-pad"
                                    />
                                </View>
                            </View>
                        </View>

                        <TouchableOpacity
                            style={styles.checkboxRow}
                            onPress={() => setFormData({ ...formData, pssrRequired: !formData.pssrRequired })}
                            activeOpacity={0.7}
                        >
                            {formData.pssrRequired ? (
                                <CheckSquare size={24} color={COLORS.secondary} strokeWidth={2.5} />
                            ) : (
                                <Square size={24} color={COLORS.textSecondary} strokeWidth={2} />
                            )}
                            <Text style={styles.checkboxLabel}>PSSR Support Required?</Text>
                        </TouchableOpacity>
                    </View>

                    <View style={styles.section}>
                        <View style={styles.sectionHeaderFlex}>
                            <Text style={styles.sectionTitle}>Discussion Points</Text>
                            <TouchableOpacity onPress={addDiscussionPoint} style={styles.addButton} activeOpacity={0.7}>
                                <Plus size={16} color={COLORS.primary} />
                                <Text style={styles.addButtonText}>Add Point</Text>
                            </TouchableOpacity>
                        </View>

                        {formData.discussionPoints.map((point, index) => (
                            <View key={index} style={styles.pointWrapper}>
                                <MessageSquare size={20} color={COLORS.textSecondary} style={styles.icon} />
                                <TextInput
                                    style={[styles.input, styles.textArea]}
                                    value={point}
                                    onChangeText={(text) => updateDiscussionPoint(text, index)}
                                    placeholder={`Discussion Point ${index + 1}`}
                                    placeholderTextColor={COLORS.textSecondary}
                                    multiline
                                />
                                <TouchableOpacity onPress={() => removeDiscussionPoint(index)} style={styles.removeBtn}>
                                    <Trash2 size={20} color={COLORS.error} />
                                </TouchableOpacity>
                            </View>
                        ))}
                    </View>

                    <View style={styles.section}>
                        <Text style={styles.sectionTitle}>Action Plan</Text>

                        {formData.actionPlans.map((item) => (
                            <TouchableOpacity
                                key={item.id}
                                style={styles.actionItem}
                                onPress={() => toggleActionItem(item.id)}
                                activeOpacity={0.7}
                            >
                                {item.completed ? (
                                    <CheckSquare size={24} color={COLORS.success} strokeWidth={2.5} />
                                ) : (
                                    <Square size={24} color="#A1A1AA" strokeWidth={2} />
                                )}
                                <Text style={[styles.actionText, item.completed && styles.actionTextCompleted]}>
                                    {item.task}
                                </Text>
                                <TouchableOpacity onPress={() => removeActionItem(item.id)} style={styles.removeBtn}>
                                    <Trash2 size={20} color={COLORS.error} />
                                </TouchableOpacity>
                            </TouchableOpacity>
                        ))}

                        <View style={styles.addActionWrapper}>
                            <TextInput
                                style={styles.addInput}
                                value={newActionItem}
                                onChangeText={setNewActionItem}
                                placeholder="Add new actionable task..."
                                placeholderTextColor={COLORS.textSecondary}
                            />
                            <TouchableOpacity onPress={addActionItem} style={styles.smallAddBtn} activeOpacity={0.8}>
                                <Plus size={24} color="#18181B" strokeWidth={2.5} />
                            </TouchableOpacity>
                        </View>
                    </View>

                    <View style={[styles.section, { marginBottom: SPACING.md }]}>
                        <View style={[styles.inputGroup, { marginBottom: 0 }]}>
                            <Text style={styles.label}>Tentative Follow-up Date</Text>
                            <TouchableOpacity
                                style={styles.inputWrapper}
                                onPress={() => setShowFollowPicker(true)}
                                activeOpacity={0.7}
                            >
                                <Calendar size={20} color={COLORS.textSecondary} style={styles.icon} />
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

                    <TouchableOpacity style={styles.saveButton} onPress={handleSave} activeOpacity={0.8}>
                        <Save size={20} color={COLORS.white} />
                        <Text style={styles.saveButtonText}>Save Movement Entry</Text>
                    </TouchableOpacity>

                </ScrollView>
            </KeyboardAvoidingView>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: COLORS.white,
    },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: SPACING.lg,
        paddingTop: 50,
        paddingBottom: SPACING.lg,
        backgroundColor: COLORS.white,
    },
    backButton: {
        width: 44,
        height: 44,
        borderRadius: 22,
        backgroundColor: COLORS.white,
        justifyContent: 'center',
        alignItems: 'center',
        ...SHADOWS.light,
    },
    headerTitle: {
        fontSize: 22,
        fontWeight: '900',
        color: '#18181B',
        letterSpacing: -0.5,
    },
    scrollContent: {
        flexGrow: 1,
        paddingHorizontal: SPACING.lg,
        paddingBottom: 80,
    },
    section: {
        marginBottom: SPACING.xl,
    },
    sectionHeaderFlex: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: SPACING.md,
    },
    sectionTitle: {
        fontSize: 22,
        fontWeight: '900',
        color: '#18181B',
        marginBottom: SPACING.md,
    },
    checkboxRow: {
        flexDirection: 'row',
        alignItems: 'center',
        marginTop: SPACING.sm,
        paddingVertical: 12,
        gap: 12,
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
        marginBottom: 8,
    },
    inputWrapper: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#F4F4F5',
        borderRadius: 100, // Pill
        paddingHorizontal: 24,
        height: 64,
    },
    icon: {
        marginRight: 10,
    },
    input: {
        flex: 1,
        height: 64,
        fontSize: 16,
        color: '#18181B',
        fontWeight: '600',
    },
    dateDisplay: {
        flex: 1,
        fontSize: 15,
        color: COLORS.text,
        fontWeight: '500',
    },
    row: {
        flexDirection: 'row',
    },
    addButton: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: COLORS.inputBackground,
        paddingHorizontal: 12,
        paddingVertical: 8,
        borderRadius: SIZES.radiusLg,
        gap: 6,
    },
    addButtonText: {
        fontSize: 13,
        fontWeight: '700',
        color: COLORS.primary,
    },
    pointWrapper: {
        flexDirection: 'row',
        alignItems: 'center', // Now beautifully centered vertically alongside the input
        backgroundColor: '#F4F4F5',
        borderRadius: 24, // softer rounding for multiline
        paddingHorizontal: SPACING.lg,
        marginBottom: SPACING.md,
    },
    textArea: {
        height: 'auto',
        minHeight: 60,
        paddingTop: 18,
        paddingBottom: 18,
    },
    removeBtn: {
        padding: 16,
        paddingRight: 0,
    },
    actionItem: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#F4F4F5',
        borderRadius: 24, // Matches discussion point bubbles
        paddingHorizontal: SPACING.lg,
        minHeight: 60, // Matches minHeight of discussion input
        marginBottom: SPACING.md,
    },
    actionText: {
        flex: 1,
        fontSize: 16,
        color: '#18181B', // Exact match
        marginLeft: 10,  // Exact match to icon margin
        fontWeight: '600', // Exact match
        lineHeight: 24,
    },
    actionTextCompleted: {
        textDecorationLine: 'line-through',
        color: '#A1A1AA', // Premium gray
    },
    addActionWrapper: {
        flexDirection: 'row',
        alignItems: 'center',
        marginTop: SPACING.sm,
        gap: 12, // Space between input and button
    },
    addInput: {
        flex: 1,
        height: 64,
        backgroundColor: '#F4F4F5',
        borderRadius: 100, // Pill
        paddingHorizontal: 24,
        fontSize: 16,
        color: '#18181B',
        fontWeight: '600',
    },
    smallAddBtn: {
        backgroundColor: '#F4F4F5', // Minimalistic grey
        height: 64,
        width: 64,
        borderRadius: 32, // Perfect circle
        justifyContent: 'center',
        alignItems: 'center',
    },
    saveButton: {
        backgroundColor: '#0F172A', // Deep Indigo
        flexDirection: 'row',
        height: 64,
        borderRadius: 100, // Pill
        justifyContent: 'center',
        alignItems: 'center',
        marginTop: SPACING.sm, // Drastically reduced margin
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
