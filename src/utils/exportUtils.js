import * as XLSX from 'xlsx';
import * as FileSystem from 'expo-file-system/legacy';
import * as Sharing from 'expo-sharing';
import { Alert } from 'react-native';

/**
 * Exports movement data to an Excel file and triggers the native sharing dialog.
 * @param {Array} data - The movement records to export.
 * @param {Object} engineerProfile - The profile of the engineer (name, number, etc.).
 */
export const exportToExcel = async (data, engineerProfile) => {
    try {
        // 1. Prepare the data for Excel
        // We want to combine profile details with movement details for each row
        const formattedData = data.map(item => ({
            'Engineer Name': item.engineerName || item.engineer || engineerProfile?.name || 'N/A',
            'Contact Number': item.engineerContact || engineerProfile?.number || 'N/A',
            'Posting Location': item.engineerLoc || engineerProfile?.postingLoc || 'N/A',
            'Engineer Email': item.engineerEmail || engineerProfile?.email || 'N/A',
            'Visit Date': item.date,
            'Customer Name': item.customer,
            'Person Met': item.person,
            'Discussion Points': Array.isArray(item.discussionPoints)
                ? item.discussionPoints.join('; ')
                : item.discussionPoints || '',
            'Action Plan': Array.isArray(item.actionPlan)
                ? item.actionPlan.map(a => `${a.completed ? '[x]' : '[ ]'} ${a.task}`).join('; ')
                : item.actionPlan,
            'Admin Remarks': item.adminRemark || '',
            'Status': item.status
        }));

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
            Alert.alert('Error', 'Sharing is not available on this device');
        }
    } catch (error) {
        console.error('Export Error:', error);
        Alert.alert('Export Failed', 'An error occurred while generating the Excel file.');
    }
};

/**
 * Exports data to CSV (Simpler version)
 */
export const exportToCSV = async (data, engineerProfile) => {
    // Similar logic but with CSV formatting if needed
    // However, XLSX library handles CSV too
};
