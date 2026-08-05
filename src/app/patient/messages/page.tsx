// src/app/patient/messages/page.tsx
'use client';

import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { ScrollArea } from '@/components/ui/scroll-area';
import { useToast } from '@/components/ui/use-toast';
import { useProfile } from '@/hooks/useProfile';
import { collection, query, where, orderBy, onSnapshot, addDoc } from 'firebase/firestore';
import { db } from '@/lib/firebase/config';
import { Send, Loader2, MessageSquare, Search } from 'lucide-react';

export default function PatientMessagesPage() {
  const { user, profile } = useProfile();
  const { toast } = useToast();
  const [conversations, setConversations] = useState<Map<string, any[]>>(new Map());
  const [activeChat, setActiveChat] = useState<string | null>(null);
  const [newMessage, setNewMessage] = useState('');
  const [loading, setLoading] = useState(true);
  const [searchDoctor, setSearchDoctor] = useState('');

  // ✅ Fetch all messages for this patient
  useEffect(() => {
    if (!user?.uid) return;

    const q = query(
      collection(db, 'consultationChat'),
      orderBy('timestamp', 'asc')
    );

    const unsubscribe = onSnapshot(q, (snapshot) => {
      const convMap = new Map<string, any[]>();
      
      snapshot.docs.forEach(doc => {
        const data = doc.data();
        // Only show messages where patient is involved
        if (data['appointmentId']) {
          const appointmentId = data['appointmentId'];
          if (!convMap.has(appointmentId)) {
            convMap.set(appointmentId, []);
          }
          convMap.get(appointmentId)!.push({
            messageId: doc.id,
            ...data
          });
        }
      });

      setConversations(convMap);
      setLoading(false);
    });

    return () => unsubscribe();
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
        {/* Chat List */}
        <Card>
          <CardHeader><CardTitle className="text-lg">Conversations</CardTitle></CardHeader>
          <CardContent>
            {conversations.size === 0 ? (
              <p className="text-center text-gray-500 py-8">No messages yet</p>
            ) : (
              <div className="space-y-2">
                {Array.from(conversations.entries()).map(([apptId, msgs]) => (
                  <button
                    key={apptId}
                    onClick={() => setActiveChat(apptId)}
                    className={`w-full text-left p-3 rounded-lg transition-colors ${
                      activeChat === apptId ? 'bg-blue-50 border border-blue-200' : 'hover:bg-gray-50'
                    }`}
                  >
                    <p className="font-medium text-sm">Appointment: {apptId.slice(-6)}</p>
                    <p className="text-xs text-gray-500">{msgs.length} messages</p>
                    <p className="text-xs text-gray-400 truncate mt-1">
                      {msgs[msgs.length - 1]?.message || 'No messages'}
                    </p>
                  </button>
                ))}
              </div>
            )}
          </CardContent>
        </Card>

        {/* Chat Window */}
        <Card className="lg:col-span-2">
          <CardHeader><CardTitle className="text-lg">{activeChat ? 'Chat' : 'Select a conversation'}</CardTitle></CardHeader>
          <CardContent>
            {!activeChat ? (
              <div className="text-center py-16 text-gray-500">
                <MessageSquare className="h-12 w-12 mx-auto mb-2 opacity-50" />
                <p>Select a conversation to view messages</p>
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