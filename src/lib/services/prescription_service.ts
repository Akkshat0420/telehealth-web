// src/lib/services/prescription-service.ts
import { PDFDocument, StandardFonts, rgb } from 'pdf-lib';
import { v4 as uuidv4 } from 'uuid';
import { CloudinaryService } from '../cloudinary/cloudinary_service';
import { doc, setDoc, getDoc } from 'firebase/firestore';
import { db } from '../firebase/config';

interface Medication {
  name: string;
  dosage: string;
  frequency: string;
  duration: string;
  instructions: string;
}

interface Prescription {
  prescriptionId?: string;
  appointmentId: string;
  doctorId: string;
  patientId: string;
  medications: Medication[];
  diagnosis: string;
  notes: string;
  pdfUrl?: string;
  createdAt: string;
}

export class PrescriptionService {
  static async createPrescription(prescriptionData: Omit<Prescription, 'pdfUrl' | 'createdAt'>) {
    try {
      const prescriptionId = uuidv4();
      
      // Generate PDF
      const pdfBuffer = await this.generatePrescriptionPDF(prescriptionData);
      
      // Upload to Cloudinary
      const cloudinaryService = new CloudinaryService();
      const uploadResult = await cloudinaryService.uploadFile(
        pdfBuffer,
        `prescriptions/${prescriptionId}.pdf`,
        'application/pdf'
      );
      const pdfUrl = typeof uploadResult === 'string'
        ? uploadResult
        : uploadResult.url;

      if (!pdfUrl) {
        throw new Error('Failed to upload prescription PDF');
      }

      const prescription: Prescription = {
        ...prescriptionData,
        prescriptionId,
        pdfUrl,
        createdAt: new Date().toISOString(),
      };

      // Save to Firestore
      await setDoc(doc(db, 'prescriptions', prescriptionId), prescription);

      return prescription;
    } catch (error: any) {
      throw new Error(`Failed to create prescription: ${error.message}`);
    }
  }

  private static async generatePrescriptionPDF(prescription: Omit<Prescription, 'pdfUrl' | 'createdAt'>): Promise<Uint8Array> {
    const pdfDoc = await PDFDocument.create();
    const page = pdfDoc.addPage([595.28, 841.89]); // A4 size
    const font = await pdfDoc.embedFont(StandardFonts.Helvetica);
    const boldFont = await pdfDoc.embedFont(StandardFonts.HelveticaBold);
    
    const { width, height } = page.getSize();
    let yPosition = height - 50;

    // Header
    page.drawText('TELEHEALTH PRESCRIPTION', {
      x: 50,
      y: yPosition,
      size: 24,
      font: boldFont,
      color: rgb(0.2, 0.4, 0.8),
    });

    yPosition -= 40;

    // Doctor and Patient Info
    page.drawText(`Date: ${new Date().toLocaleDateString()}`, {
      x: 50,
      y: yPosition,
      size: 12,
      font,
    });

    yPosition -= 20;

    page.drawText(`Prescription ID: ${uuidv4()}`, {
      x: 50,
      y: yPosition,
      size: 10,
      font,
    });

    yPosition -= 30;

    // Diagnosis
    page.drawText('Diagnosis:', {
      x: 50,
      y: yPosition,
      size: 14,
      font: boldFont,
    });

    yPosition -= 20;

    page.drawText(prescription.diagnosis, {
      x: 70,
      y: yPosition,
      size: 12,
      font,
    });

    yPosition -= 30;

    // Medications
    page.drawText('Medications:', {
      x: 50,
      y: yPosition,
      size: 14,
      font: boldFont,
    });

    yPosition -= 25;

    prescription.medications.forEach((med, index) => {
      page.drawText(`${index + 1}. ${med.name}`, {
        x: 70,
        y: yPosition,
        size: 12,
        font: boldFont,
      });
      
      yPosition -= 18;
      
      page.drawText(`   Dosage: ${med.dosage} | Frequency: ${med.frequency} | Duration: ${med.duration}`, {
        x: 80,
        y: yPosition,
        size: 10,
        font,
      });
      
      yPosition -= 18;
      
      page.drawText(`   Instructions: ${med.instructions}`, {
        x: 80,
        y: yPosition,
        size: 10,
        font,
      });
      
      yPosition -= 25;
    });

    // Notes
    if (prescription.notes) {
      page.drawText('Additional Notes:', {
        x: 50,
        y: yPosition,
        size: 14,
        font: boldFont,
      });

      yPosition -= 20;

      page.drawText(prescription.notes, {
        x: 70,
        y: yPosition,
        size: 12,
        font,
      });
    }

    // Footer
    page.drawText('This is a computer-generated prescription.', {
      x: 50,
      y: 50,
      size: 8,
      font,
      color: rgb(0.5, 0.5, 0.5),
    });

    const pdfBytes = await pdfDoc.save();
    return pdfBytes;
  }

  static async getPrescription(prescriptionId: string): Promise<Prescription | null> {
    try {
      const docRef = doc(db, 'prescriptions', prescriptionId);
      const docSnap = await getDoc(docRef);
      
      if (docSnap.exists()) {
        return { prescriptionId: docSnap.id, ...docSnap.data() } as Prescription;
      }
      return null;
    } catch (error: any) {
      throw new Error(error.message);
    }
  }
}