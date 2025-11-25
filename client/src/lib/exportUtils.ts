import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';

export interface ReportData {
  sessionId: string;
  date: string;
  duration: string;
  narrative: string;
  insights: string[];
  metrics: {
    avgHeartRate: number;
    avgCognitiveLoad: number;
    avgEngagement: number;
  };
}

/**
 * Export report to PDF
 */
export async function exportReportToPDF(
  elementId: string,
  filename: string = 'neurotwin-report.pdf'
): Promise<void> {
  try {
    const element = document.getElementById(elementId);
    if (!element) {
      throw new Error(`Element with id "${elementId}" not found`);
    }

    // Create canvas from HTML element
    const canvas = await html2canvas(element, {
      backgroundColor: '#0f172a', // Dark background
      scale: 2,
      logging: false,
    });

    // Create PDF
    const imgData = canvas.toDataURL('image/png');
    const pdf = new jsPDF({
      orientation: 'portrait',
      unit: 'mm',
      format: 'a4',
    });

    const imgWidth = 210; // A4 width in mm
    const imgHeight = (canvas.height * imgWidth) / canvas.width;
    let heightLeft = imgHeight;
    let position = 0;

    // Add image to PDF, handling multiple pages if needed
    pdf.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight);
    heightLeft -= 297; // A4 height in mm

    while (heightLeft >= 0) {
      position = heightLeft - imgHeight;
      pdf.addPage();
      pdf.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight);
      heightLeft -= 297;
    }

    pdf.save(filename);
  } catch (error) {
    console.error('Error exporting to PDF:', error);
    throw error;
  }
}

/**
 * Export report data to JSON
 */
export function exportReportToJSON(
  data: ReportData,
  filename: string = 'neurotwin-report.json'
): void {
  try {
    const jsonString = JSON.stringify(data, null, 2);
    const blob = new Blob([jsonString], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  } catch (error) {
    console.error('Error exporting to JSON:', error);
    throw error;
  }
}

/**
 * Export report data to CSV
 */
export function exportReportToCSV(
  data: ReportData,
  filename: string = 'neurotwin-report.csv'
): void {
  try {
    const headers = ['Metric', 'Value'];
    const rows = [
      ['Session ID', data.sessionId],
      ['Date', data.date],
      ['Duration', data.duration],
      ['Average Heart Rate', data.metrics.avgHeartRate.toString()],
      ['Average Cognitive Load', data.metrics.avgCognitiveLoad.toString()],
      ['Average Engagement', data.metrics.avgEngagement.toString()],
      ['Narrative', data.narrative],
    ];

    const csvContent = [
      headers.join(','),
      ...rows.map(row => row.map(cell => `"${cell}"`).join(',')),
    ].join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  } catch (error) {
    console.error('Error exporting to CSV:', error);
    throw error;
  }
}
