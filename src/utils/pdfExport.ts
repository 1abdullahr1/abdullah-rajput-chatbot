import jsPDF from 'jspdf';
import { Message } from '@/types/chat';
import { format } from 'date-fns';

export function exportChatToPDF(messages: Message[]) {
  if (messages.length === 0) {
    alert('No messages to export');
    return;
  }

  try {
    // Create new PDF document
    const doc = new jsPDF();
    
    // Set up document styling
    const pageWidth = doc.internal.pageSize.getWidth();
    const pageHeight = doc.internal.pageSize.getHeight();
    const margin = 20;
    const maxLineWidth = pageWidth - (margin * 2);
    
    let yPosition = margin;
    
    // Add title
    doc.setFontSize(20);
    doc.setFont('helvetica', 'bold');
    doc.text('Abdullah Rajput - Chat History', margin, yPosition);
    yPosition += 15;
    
    // Add export date
    doc.setFontSize(10);
    doc.setFont('helvetica', 'normal');
    const exportDate = format(new Date(), 'PPpp');
    doc.text(`Exported on: ${exportDate}`, margin, yPosition);
    yPosition += 20;
    
    // Process each message
    messages.forEach((message, index) => {
      // Check if we need a new page
      if (yPosition > pageHeight - 40) {
        doc.addPage();
        yPosition = margin;
      }
      
      // Add message header
      doc.setFontSize(12);
      doc.setFont('helvetica', 'bold');
      const sender = message.role === 'user' ? 'You' : 'Abdullah Rajput';
      const timestamp = format(message.timestamp, 'MMM d, yyyy HH:mm');
      const header = `${sender} - ${timestamp}`;
      
      doc.text(header, margin, yPosition);
      yPosition += 8;
      
      // Add message content
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(10);
      
      // Split long text into lines
      const lines = doc.splitTextToSize(message.content, maxLineWidth);
      
      // Check if content fits on current page
      const contentHeight = lines.length * 5;
      if (yPosition + contentHeight > pageHeight - 20) {
        doc.addPage();
        yPosition = margin;
        // Re-add header on new page if needed
        doc.setFontSize(12);
        doc.setFont('helvetica', 'bold');
        doc.text(header, margin, yPosition);
        yPosition += 8;
        doc.setFont('helvetica', 'normal');
        doc.setFontSize(10);
      }
      
      // Add content lines
      lines.forEach((line: string) => {
        doc.text(line, margin, yPosition);
        yPosition += 5;
      });
      
      yPosition += 10; // Add spacing between messages
    });
    
    // Generate filename with current date
    const filename = `abdullah-rajput-chat-${format(new Date(), 'yyyy-MM-dd-HHmm')}.pdf`;
    
    // Save the PDF
    doc.save(filename);
  } catch (error) {
    console.error('Error exporting PDF:', error);
    alert('Failed to export PDF. Please try again.');
  }
}