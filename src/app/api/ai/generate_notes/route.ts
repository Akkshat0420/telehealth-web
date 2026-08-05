// src/app/api/ai/generate-notes/route.ts
import { NextRequest, NextResponse } from 'next/server';
import { AIClinicalService } from '@/lib/services/ai_service';
import { verifyAuth } from '@/lib/middelware/auth';

export async function POST(req: NextRequest) {
  try {
    const user = await verifyAuth(req);
    if (!user || (user as { role?: string }).role !== 'doctor') {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const body = await req.json();
    const aiService = new AIClinicalService();
    
    const notes = await aiService.generateClinicalNotes(
      {
        symptoms: body.symptoms,
        observations: body.observations,
        medicalHistory: body.medicalHistory,
      },
      body.provider || 'openai'
    );

    return NextResponse.json({ success: true, notes });
  } catch (error: any) {
    return NextResponse.json(
      { error: error.message },
      { status: 500 }
    );
  }
}