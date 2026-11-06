import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';

export async function exportNotesToPdf(pagesContainerId, title = 'Handwritten-Notes') {
  const container = document.getElementById(pagesContainerId);
  if (!container) {
    throw new Error('Notes container not found');
  }

  // Find all page sheets inside the container
  const pageElements = container.querySelectorAll('.handwritten-page-sheet');
  if (!pageElements || pageElements.length === 0) {
    throw new Error('No note pages to export');
  }

  // Initialize jsPDF in A4 portrait (210 x 297 mm)
  const pdf = new jsPDF({
    orientation: 'portrait',
    unit: 'mm',
    format: 'a4',
    compress: true
  });

  const pdfWidth = pdf.internal.pageSize.getWidth();
  const pdfHeight = pdf.internal.pageSize.getHeight();

  for (let i = 0; i < pageElements.length; i++) {
    const pageEl = pageElements[i];

    // High quality rasterization
    const canvas = await html2canvas(pageEl, {
      scale: 2, // 2x retina clarity
      useCORS: true,
      logging: false,
      backgroundColor: '#ffffff'
    });

    const imgData = canvas.toDataURL('image/jpeg', 0.95);

    if (i > 0) {
      pdf.addPage('a4', 'portrait');
    }

    // Add image fitting into A4 bounds
    pdf.addImage(imgData, 'JPEG', 0, 0, pdfWidth, pdfHeight, undefined, 'FAST');
  }

  const sanitized = title.replace(/[^a-zA-Z0-9_-]/g, '_').slice(0, 40);
  const filename = `InkScribe_${sanitized}_ExamNotes.pdf`;
  pdf.save(filename);
  return filename;
}

