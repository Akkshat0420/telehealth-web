// src/app/doctor/messages/page.tsx
'use client';

import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { ScrollArea } from '@/components/ui/scroll-area';
import { useToast } from '@/components/ui/use-toast';
import { useProfile } from '@/hooks/useProfile';
import { collection, query, where, orderBy, onSnapshot, addDoc, getDocs } from 'firebase/firestore';
import { db } from '@/lib/firebase/config';
import { Send, Loader2, MessageSquare } from 'lucide-react';

export default function DoctorMessagesPage() {
  const { user } = useProfile();
  const { toast } = useToast();
  const [conversations, setConversations] = useState<Map<string, any[]>>(new Map());
  const [activeChat, setActiveChat] = useState<string | null>(null);
  const [newMessage, setNewMessage] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user?.uid) return;

    // Get all appointments for this doctor
    const loadAppointments = async () => {
      const apptQuery = query(
        collection(db, 'appointments'),
        where('doctorId', '==', user.uid)
      );
      const apptSnapshot = await getDocs(apptQuery);
      const apptIds = apptSnapshot.docs.map(doc => doc.id);
      
      // Listen to all chat messages
      const chatQuery = query(
        collection(db, 'consultationChat'),
        orderBy('timestamp', 'asc')
      );

      onSnapshot(chatQuery, (snapshot) => {
        const convMap = new Map<string, any[]>();
        
        snapshot.docs.forEach(doc => {
          const data = doc.data();
          const apptId = data['appointmentId'];
          
          // Only show messages for doctor's appointments
          if (apptId && apptIds.includes(apptId)) {
            if (!convMap.has(apptId)) {
              convMap.set(apptId, []);
            }
            convMap.get(apptId)!.push({
              messageId: doc.id,
              ...data
            });
          }
        });

        setConversations(convMap);
        setLoading(false);
      });
    };

    loadAppointments();
  }, [user?.uid]);

  const sendMessage = async () => {
    if (!newMessage.trim() || !activeChat) return;

    try {
      await addDoc(collection(db, 'consultationChat'), {
        appointmentId: activeChat,
        senderId: user?.uid,
        message: newMessage.trim(),
        timestamp: new Date().toISOString(),
        read: false,
      });
      setNewMessage('');
    } catch (error: any) {
      toast({ title: 'Error', description: error.message, variant: 'destructive' });
    }
  };

  const activeMessages = activeChat ? (conversations.get(activeChat) || []) : [];

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold">Messages</h1>
      
      <div className="grid lg:grid-cols-3 gap-6">
        <Card>
          <CardHeader><CardTitle className="text-lg">Conversations</CardTitle></CardHeader>
          <CardContent>
            {loading ? (
              <Loader2 className="h-6 w-6 animate-spin mx-auto" />
            ) : conversations.size === 0 ? (
              <p className="text-center text-gray-500 py-8">No messages</p>
            ) : (
              <div className="space-y-2">
                {Array.from(conversations.entries()).map(([apptId, msgs]) => (
                  <button
                    key={apptId}
                    onClick={() => setActiveChat(apptId)}
                    className={`w-full text-left p-3 rounded-lg ${
                      activeChat === apptId ? 'bg-blue-50 border border-blue-200' : 'hover:bg-gray-50'
                    }`}
                  >
                    <p className="font-medium text-sm">Chat {apptId.slice(-6)}</p>
                    <p className="text-xs text-gray-500">{msgs.length} messages</p>
                  </button>
                ))}
              </div>
            )}
          </CardContent>
        </Card>

        <Card className="lg:col-span-2">
          <CardHeader><CardTitle className="text-lg">{activeChat ? 'Chat' : 'Select conversation'}</CardTitle></CardHeader>
          <CardContent>
            {!activeChat ? (
              <div className="text-center py-16 text-gray-500">
                <MessageSquare className="h-12 w-12 mx-auto mb-2 opacity-50" />
                <p>Select a conversation</p>
              </div>
            ) : (
              <div className="space-y-4">
                <ScrollArea className="h-96">
                  <div className="space-y-3 p-2">
                    {activeMessages.map((msg) => (
                      <div key={msg.messageId} className={`flex ${msg.senderId === user?.uid ? 'justify-end' : 'justify-start'}`}>
                        <div className={`max-w-[70%] rounded-lg px-4 py-2 ${
                          msg.senderId === user?.uid ? 'bg-blue-600 text-white' : 'bg-gray-100'
                        }`}>
                          <p className="text-sm">{msg.message}</p>
                          <p className="text-xs mt-1 opacity-70">
                            {new Date(msg.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </ScrollArea>
                <div className="flex space-x-2 pt-4 border-t">
                  <Input
                    placeholder="Type a message..."
                    value={newMessage}
                    onChange={e => setNewMessage(e.target.value)}
                    onKeyPress={e => e.key === 'Enter' && sendMessage()}
                    className="flex-1"
                  />
                  <Button onClick={sendMessage} disabled={!newMessage.trim()} size="icon">
                    <Send className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}