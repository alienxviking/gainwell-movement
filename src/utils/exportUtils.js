import * as XLSX from 'xlsx';
import * as FileSystem from 'expo-file-system/legacy';
import * as Sharing from 'expo-sharing';
import CustomAlert from '../components/CustomAlert';

/**
 * Exports movement data to an Excel file and triggers the native sharing dialog.
 * @param {Array} data - The movement records to export.
 * @param {Object} profilesMap - A map of engineer IDs to their profile details.
 */
export const exportToExcel = async (data, profilesMap = {}) => {
    try {
        // 1. Prepare the data for Excel
        const formattedData = data.map(item => {
            // Priority 1: Joined profile from Supabase
            // Priority 2: Lookup from the profilesMap (for newly added records)
            let profile = Array.isArray(item.profiles) ? item.profiles[0] : item.profiles;

            if (!profile && item.engineer_id && profilesMap[item.engineer_id]) {
                profile = profilesMap[item.engineer_id];
            }

            return {
                'Engineer Name': item.engineer_name || 'N/A',
                'Engineer Contact': profile?.number || 'N/A',
                'Posting Location': profile?.posting_loc || 'N/A',
                'Engineer Email': profile?.email || 'N/A',
                'Visit Date': item.visit_date || 'N/A',
                'Customer Name': item.customer_name || 'N/A',
                'Person Met': item.person_met_name || 'N/A',
                'Person Met Contact': item.person_met_phone || 'N/A',
                'Discussion Points': Array.isArray(item.discussion_points)
                    ? item.discussion_points.join('; ')
                    : item.discussion_points || '',
                'Action Plan': Array.isArray(item.action_plans)
                    ? item.action_plans.map(a => `${a.completed ? '[x]' : '[ ]'} ${a.task}`).join('; ')
                    : item.action_plans,
                'PSSR Support': item.pssr_required ? 'Yes' : 'No',
                'Admin Remarks': item.admin_remark || '',
                'Status': item.status
            };
        });

        // 2. Create the worksheet and workbook
        const ws = XLSX.utils.json_to_sheet(formattedData);
        const wb = XLSX.utils.book_new();
        XLSX.utils.book_append_sheet(wb, ws, 'Movements');

        // 3. Generate binary string
        const wbout = XLSX.write(wb, { type: 'base64', bookType: 'xlsx' });

        // 4. Save to file system
        const fileName = `Gainwell_Movement_${new Date().getTime()}.xlsx`;
        const uri = FileSystem.cacheDirectory + fileName;

        await FileSystem.writeAsStringAsync(uri, wbout, {
            encoding: 'base64', // Using string literal to avoid property errors
        });

        // 5. Share the file
        if (await Sharing.isAvailableAsync()) {
            await Sharing.shareAsync(uri, {
                mimeType: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
                dialogTitle: 'Export Movement Data',
                UTI: 'com.microsoft.excel.xlsx',
            });
        } else {
            CustomAlert.alert('Error', 'Sharing is not available on this device');
        }
    } catch (error) {
        console.error('Export Error:', error);
        CustomAlert.alert('Export Failed', 'An error occurred while generating the Excel file.');
    }
};

/**
 * Exports data to CSV (Simpler version)
 */
export const exportToCSV = async (data, engineerProfile) => {
    // Similar logic but with CSV formatting if needed
    // However, XLSX library handles CSV too
};
