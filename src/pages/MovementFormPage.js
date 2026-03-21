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
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';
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
    const { colors, spacing, shadows, sizes, isDark } = useTheme();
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
        <View style={[styles.container, { backgroundColor: colors.background }]}>
            <View style={[styles.header, { 
                paddingTop: 50,
                backgroundColor: colors.background
            }]}>
                <TouchableOpacity onPress={() => navigation.goBack()} style={[styles.backButton, { backgroundColor: colors.surface, ...shadows.light }]} activeOpacity={0.7}>
                    <ArrowLeft color={colors.text} size={24} />
                </TouchableOpacity>
                <Text style={[styles.headerTitle, { color: colors.text }]}>New Movement</Text>
                <View style={{ width: 44 }} />
            </View>

            <KeyboardAvoidingView 
                style={{ flex: 1 }} 
                behavior={Platform.OS === 'ios' ? 'padding' : undefined}
            >
                <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
                    
                    <View style={styles.section}>
                        <Text style={[styles.sectionTitle, { color: colors.text }]}>Visit Details</Text>

                        <View style={styles.inputGroup}>
                            <Text style={[styles.label, { color: colors.textSecondary }]}>Engineer Visit Date</Text>
                            <TouchableOpacity
                                style={[styles.inputWrapper, { backgroundColor: colors.inputBackground }]}
                                onPress={() => setShowVisitPicker(true)}
                                activeOpacity={0.7}
                            >
                                <Calendar size={20} color={colors.textSecondary} style={styles.icon} />
                                <Text style={[styles.dateDisplay, { color: colors.text }]}>{visitDate.toLocaleDateString()}</Text>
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
                            <Text style={[styles.label, { color: colors.textSecondary }]}>Customer Name</Text>
                            <View style={[styles.inputWrapper, { backgroundColor: colors.inputBackground }]}>
                                <Users size={20} color={colors.textSecondary} style={styles.icon} />
                                <TextInput
                                    style={[styles.input, { color: colors.text }]}
                                    value={formData.customerName}
                                    onChangeText={(text) => setFormData({ ...formData, customerName: text })}
                                    placeholder="Enter customer name"
                                    placeholderTextColor={colors.textSecondary}
                                />
                            </View>
                        </View>

                        <View style={styles.row}>
                            <View style={[styles.inputGroup, { flex: 1, marginRight: spacing.sm }]}>
                                <Text style={[styles.label, { color: colors.textSecondary }]}>Person Met</Text>
                                <View style={[styles.inputWrapper, { backgroundColor: colors.inputBackground, paddingHorizontal: 16 }]}>
                                    <User size={20} color={colors.textSecondary} style={styles.icon} />
                                    <TextInput
                                        style={[styles.input, { color: colors.text }]}
                                        value={formData.personMetName}
                                        onChangeText={(text) => setFormData({ ...formData, personMetName: text })}
                                        placeholder="Name"
                                        placeholderTextColor={colors.textSecondary}
                                    />
                                </View>
                            </View>
                            <View style={[styles.inputGroup, { flex: 1, marginLeft: spacing.sm }]}>
                                <Text style={[styles.label, { color: colors.textSecondary }]}>Contact</Text>
                                <View style={[styles.inputWrapper, { backgroundColor: colors.inputBackground, paddingHorizontal: 16 }]}>
                                    <Phone size={20} color={colors.textSecondary} style={styles.icon} />
                                    <TextInput
                                        style={[styles.input, { color: colors.text }]}
                                        value={formData.personMetPhone}
                                        onChangeText={(text) => setFormData({ ...formData, personMetPhone: text })}
                                        placeholder="Number"
                                        placeholderTextColor={colors.textSecondary}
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
                                <CheckSquare size={24} color={colors.secondary} strokeWidth={2.5} />
                            ) : (
                                <Square size={24} color={colors.textSecondary} strokeWidth={2} />
                            )}
                            <Text style={[styles.checkboxLabel, { color: colors.text }]}>PSSR Support Required?</Text>
                        </TouchableOpacity>
                    </View>

                    <View style={styles.section}>
                        <View style={styles.sectionHeaderFlex}>
                            <Text style={[styles.sectionTitle, { color: colors.text }]}>Discussion Points</Text>
                            <TouchableOpacity onPress={addDiscussionPoint} style={[styles.addButton, { backgroundColor: colors.inputBackground }]} activeOpacity={0.7}>
                                <Plus size={16} color={colors.primary} />
                                <Text style={[styles.addButtonText, { color: colors.primary }]}>Add Point</Text>
                            </TouchableOpacity>
                        </View>

                        {formData.discussionPoints.map((point, index) => (
                            <View key={index} style={[styles.pointWrapper, { backgroundColor: colors.inputBackground }]}>
                                <MessageSquare size={20} color={colors.textSecondary} style={styles.icon} />
                                <TextInput
                                    style={[styles.input, styles.textArea, { color: colors.text }]}
                                    value={point}
                                    onChangeText={(text) => updateDiscussionPoint(text, index)}
                                    placeholder={`Discussion Point ${index + 1}`}
                                    placeholderTextColor={colors.textSecondary}
                                    multiline
                                />
                                <TouchableOpacity onPress={() => removeDiscussionPoint(index)} style={styles.removeBtn}>
                                    <Trash2 size={20} color={colors.error} />
                                </TouchableOpacity>
                            </View>
                        ))}
                    </View>

                    <View style={styles.section}>
                        <Text style={[styles.sectionTitle, { color: colors.text }]}>Action Plan</Text>
 
                        {formData.actionPlans.map((item) => (
                            <TouchableOpacity
                                key={item.id}
                                style={[styles.actionItem, { backgroundColor: colors.inputBackground }]}
                                onPress={() => toggleActionItem(item.id)}
                                activeOpacity={0.7}
                            >
                                {item.completed ? (
                                    <CheckSquare size={24} color={colors.success} strokeWidth={2.5} />
                                ) : (
                                    <Square size={24} color={isDark ? colors.textSecondary : "#A1A1AA"} strokeWidth={2} />
                                )}
                                <Text style={[
                                    styles.actionText, 
                                    { color: colors.text },
                                    item.completed && { textDecorationLine: 'line-through', color: colors.textSecondary }
                                ]}>
                                    {item.task}
                                </Text>
                                <TouchableOpacity onPress={() => removeActionItem(item.id)} style={styles.removeBtn}>
                                    <Trash2 size={20} color={colors.error} />
                                </TouchableOpacity>
                            </TouchableOpacity>
                        ))}

                        <View style={styles.addActionWrapper}>
                            <TextInput
                                style={[styles.addInput, { backgroundColor: colors.inputBackground, color: colors.text }]}
                                value={newActionItem}
                                onChangeText={setNewActionItem}
                                placeholder="Add new actionable task..."
                                placeholderTextColor={colors.textSecondary}
                            />
                            <TouchableOpacity onPress={addActionItem} style={[styles.smallAddBtn, { backgroundColor: colors.inputBackground }]} activeOpacity={0.8}>
                                <Plus size={24} color={colors.text} strokeWidth={2.5} />
                            </TouchableOpacity>
                        </View>
                    </View>
 
                    <View style={[styles.section, { marginBottom: spacing.md }]}>
                        <View style={[styles.inputGroup, { marginBottom: 0 }]}>
                            <Text style={[styles.label, { color: colors.textSecondary }]}>Tentative Follow-up Date</Text>
                            <TouchableOpacity
                                style={[styles.inputWrapper, { backgroundColor: colors.inputBackground }]}
                                onPress={() => setShowFollowPicker(true)}
                                activeOpacity={0.7}
                            >
                                <Calendar size={20} color={colors.textSecondary} style={styles.icon} />
                                <Text style={[styles.dateDisplay, { color: colors.text }]}>{followUpDate.toLocaleDateString()}</Text>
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

                    <TouchableOpacity style={[styles.saveButton, { backgroundColor: colors.primary, ...shadows.medium }]} onPress={handleSave} activeOpacity={0.8}>
                        <Save size={20} color={colors.white} />
                        <Text style={[styles.saveButtonText, { color: colors.white }]}>Save Movement Entry</Text>
                    </TouchableOpacity>

                </ScrollView>
            </KeyboardAvoidingView>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: 24,
        paddingTop: 50,
        paddingBottom: 24,
    },
    backButton: {
        width: 44,
        height: 44,
        borderRadius: 22,
        justifyContent: 'center',
        alignItems: 'center',
    },
    headerTitle: {
        fontSize: 22,
        fontWeight: '900',
        letterSpacing: -0.5,
    },
    scrollContent: {
        flexGrow: 1,
        paddingHorizontal: 24,
        paddingBottom: 80,
    },
    section: {
        marginBottom: 32,
    },
    sectionHeaderFlex: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 16,
    },
    sectionTitle: {
        fontSize: 22,
        fontWeight: '900',
        marginBottom: 16,
    },
    checkboxRow: {
        flexDirection: 'row',
        alignItems: 'center',
        marginTop: 8,
        paddingVertical: 12,
        gap: 12,
    },
    checkboxLabel: {
        fontSize: 15,
        fontWeight: '600',
    },
    inputGroup: {
        marginBottom: 16,
    },
    label: {
        fontSize: 14,
        fontWeight: '600',
        marginBottom: 8,
    },
    inputWrapper: {
        flexDirection: 'row',
        alignItems: 'center',
        borderRadius: 100, 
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
        fontWeight: '600',
    },
    dateDisplay: {
        flex: 1,
        fontSize: 15,
        fontWeight: '500',
    },
    row: {
        flexDirection: 'row',
    },
    addButton: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 12,
        paddingVertical: 8,
        borderRadius: 100,
        gap: 6,
    },
    addButtonText: {
        fontSize: 13,
        fontWeight: '700',
    },
    pointWrapper: {
        flexDirection: 'row',
        alignItems: 'center', 
        borderRadius: 24, 
        paddingHorizontal: 24,
        marginBottom: 16,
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
        borderRadius: 24, 
        paddingHorizontal: 24,
        minHeight: 60, 
        marginBottom: 16,
    },
    actionText: {
        flex: 1,
        fontSize: 16,
        marginLeft: 10,  
        fontWeight: '600', 
        lineHeight: 24,
    },
    actionTextCompleted: {
        textDecorationLine: 'line-through',
    },
    addActionWrapper: {
        flexDirection: 'row',
        alignItems: 'center',
        marginTop: 8,
        gap: 12, 
    },
    addInput: {
        flex: 1,
        height: 64,
        borderRadius: 100, 
        paddingHorizontal: 24,
        fontSize: 16,
        fontWeight: '600',
    },
    smallAddBtn: {
        height: 64,
        width: 64,
        borderRadius: 32, 
        justifyContent: 'center',
        alignItems: 'center',
    },
    saveButton: {
        flexDirection: 'row',
        height: 64,
        borderRadius: 100, 
        justifyContent: 'center',
        alignItems: 'center',
        marginTop: 8, 
        gap: 10,
    },
    saveButtonText: {
        fontSize: 18,
        fontWeight: '700',
    },
});

export default MovementFormPage;
