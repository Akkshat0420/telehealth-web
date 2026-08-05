// // src/components/consultation/ConsultationChat.tsx
// 'use client';

// import React, { useState, useEffect, useRef } from 'react';
// import { Button } from '@/components/ui/button';
// import { Input } from '@/components/ui/input';
// import { ScrollArea } from '@/components/ui/scroll-area';
// import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
// import { useToast } from '@/components/ui/use-toast';
// import {
//   collection,
//   addDoc,
//   query,
//   where,
//   orderBy,
//   onSnapshot,
//   serverTimestamp,
// } from 'firebase/firestore';
// import { db } from '@/lib/firebase/config';
// import { COLLECTIONS } from '@/types/database';
// import type { ChatMessage } from '@/types/database';
// import {
//   Send,
//   Paperclip,
//   Image,
//   FileText,
//   X,
//   MessageSquare,
//   Download,
// } from 'lucide-react';

// interface ConsultationChatProps {
//   appointmentId: string;
//   userId: string;
//   onClose: () => void;
// }

// export const ConsultationChat: React.FC<ConsultationChatProps> = ({
//   appointmentId,
//   userId,
//   onClose,
// }) => {
//   const { toast } = useToast();
//   const messagesEndRef = useRef<HTMLDivElement>(null);
//   const fileInputRef = useRef<HTMLInputElement>(null);

//   const [messages, setMessages] = useState<ChatMessage[]>([]);
//   const [newMessage, setNewMessage] = useState('');
//   const [isUploading, setIsUploading] = useState(false);
//   const [selectedFile, setSelectedFile] = useState<File | null>(null);

//   // Subscribe to chat messages
//   useEffect(() => {
//     const q = query(
//       collection(db, COLLECTIONS.CONSULTATION_CHAT),
//       where('appointmentId', '==', appointmentId),
//       orderBy('timestamp', 'asc')
//     );

//     const unsubscribe = onSnapshot(q, (snapshot) => {
//       const chatMessages = snapshot.docs.map((doc) => ({
//         messageId: doc.id,
//         ...doc.data(),
//       })) as ChatMessage[];
//       setMessages(chatMessages);
//       scrollToBottom();
//     });

//     return () => unsubscribe();
//   }, [appointmentId]);

//   const scrollToBottom = () => {
//     setTimeout(() => {
//       messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
//     }, 100);
//   };

//   const sendMessage = async () => {
//     if (!newMessage.trim() && !selectedFile) return;

//     try {
//       let attachmentUrl = '';
//       let attachmentType = '';
//       let attachmentName = '';

//       // Upload file if selected
//       if (selectedFile) {
//         setIsUploading(true);
//         const formData = new FormData();
//         formData.append('file', selectedFile);
//         formData.append('appointmentId', appointmentId);
//         formData.append('type', 'chat');

//         const response = await fetch('/api/upload/chat', {
//           method: 'POST',
//           body: formData,
//         });

//         if (response.ok) {
//           const data = await response.json();
//           attachmentUrl = data.url;
//           attachmentType = selectedFile.type.startsWith('image/') ? 'image' : 'document';
//           attachmentName = selectedFile.name;
//         }
//       }

//       // Add message to Firestore
//       await addDoc(collection(db, COLLECTIONS.CONSULTATION_CHAT), {
//         appointmentId,
//         senderId: userId,
//         message: newMessage.trim(),
//         attachmentUrl,
//         attachmentType,
//         attachmentName,
//         timestamp: new Date().toISOString(),
//         read: false,
//       });

//       setNewMessage('');
//       setSelectedFile(null);
//       setIsUploading(false);
//     } catch (error) {
//       console.error('Error sending message:', error);
//       toast({
//         title: 'Error',
//         description: 'Failed to send message',
//         variant: 'destructive',
//       });
//     }
//   };

//   const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
//     const file = e.target.files?.[0];
//     if (file) {
//       // Validate file size (max 10MB for chat)
//       if (file.size > 10 * 1024 * 1024) {
//         toast({
//           title: 'File too large',
//           description: 'Maximum file size is 10MB',
//           variant: 'destructive',
//         });
//         return;
//       }
//       setSelectedFile(file);
//     }
//   };

//   const handleKeyPress = (e: React.KeyboardEvent) => {
//     if (e.key === 'Enter' && !e.shiftKey) {
//       e.preventDefault();
//       sendMessage();
//     }
//   };

//   const formatTime = (timestamp: string) => {
//     return new Date(timestamp).toLocaleTimeString('en-US', {
//       hour: '2-digit',
//       minute: '2-digit',
//     });
//   };

//   return (
//     <div className="h-full flex flex-col bg-white">
//       {/* Header */}
//       <div className="flex items-center justify-between p-4 border-b">
//         <div className="flex items-center space-x-2">
//           <MessageSquare className="h-5 w-5 text-blue-600" />
//           <h2 className="text-lg font-semibold">Chat</h2>
//         </div>
//         <Button variant="ghost" size="icon" onClick={onClose}>
//           <X className="h-4 w-4" />
//         </Button>
//       </div>

//       {/* Messages */}
//       <ScrollArea className="flex-1 p-4">
//         <div className="space-y-4">
//           {messages.length === 0 && (
//             <div className="text-center text-gray-500 py-8">
//               <MessageSquare className="h-12 w-12 mx-auto mb-2 opacity-50" />
//               <p>No messages yet</p>
//               <p className="text-sm">Start the conversation</p>
//             </div>
//           )}

//           {messages.map((msg) => (
//             <div
//               key={msg.messageId}
//               className={`flex ${
//                 msg.senderId === userId ? 'justify-end' : 'justify-start'
//               }`}
//             >
//               <div
//                 className={`max-w-[80%] ${
//                   msg.senderId === userId
//                     ? 'bg-blue-600 text-white'
//                     : 'bg-gray-100 text-gray-900'
//                 } rounded-lg p-3`}
//               >
//                 {/* Attachment */}
//                 {msg.attachmentUrl && (
//                   <div className="mb-2">
//                     {msg.attachmentType === 'image' ? (
//                       <img
//                         src={msg.attachmentUrl}
//                         alt={msg.attachmentName}
//                         className="rounded-lg max-w-full cursor-pointer"
//                         onClick={() => window.open(msg.attachmentUrl, '_blank')}
//                       />
//                     ) : (
//                       <a
//                         href={msg.attachmentUrl}
//                         target="_blank"
//                         rel="noopener noreferrer"
//                         className="flex items-center space-x-2 p-2 bg-white rounded border"
//                       >
//                         <FileText className="h-4 w-4" />
//                         <span className="text-sm truncate">
//                           {msg.attachmentName}
//                         </span>
//                         <Download className="h-4 w-4" />
//                       </a>
//                     )}
//                   </div>
//                 )}

//                 {/* Message text */}
//                 {msg.message && <p className="text-sm">{msg.message}</p>}

//                 {/* Timestamp */}
//                 <p
//                   className={`text-xs mt-1 ${
//                     msg.senderId === userId
//                       ? 'text-blue-200'
//                       : 'text-gray-500'
//                   }`}
//                 >
//                   {formatTime(msg.timestamp)}
//                 </p>
//               </div>
//             </div>
//           ))}
//           <div ref={messagesEndRef} />
//         </div>
//       </ScrollArea>

//       {/* File Preview */}
//       {selectedFile && (
//         <div className="px-4 py-2 bg-gray-50 border-t">
//           <div className="flex items-center justify-between">
//             <div className="flex items-center space-x-2">
//               {selectedFile.type.startsWith('image/') ? (
//                 <Image className="h-4 w-4" />
//               ) : (
//                 <FileText className="h-4 w-4" />
//               )}
//               <span className="text-sm truncate">{selectedFile.name}</span>
//             </div>
//             <Button
//               variant="ghost"
//               size="icon"
//               onClick={() => setSelectedFile(null)}
//             >
//               <X className="h-4 w-4" />
//             </Button>
//           </div>
//         </div>
//       )}

//       {/* Input */}
//       <div className="p-4 border-t">
//         <div className="flex items-center space-x-2">
//           <input
//             type="file"
//             ref={fileInputRef}
//             className="hidden"
//             onChange={handleFileSelect}
//             accept="image/*,.pdf,.doc,.docx"
//           />
//           <Button
//             variant="ghost"
//             size="icon"
//             onClick={() => fileInputRef.current?.click()}
//           >
//             <Paperclip className="h-5 w-5" />
//           </Button>
          
//           <Input
//             placeholder="Type a message..."
//             value={newMessage}
//             onChange={(e) => setNewMessage(e.target.value)}
//             onKeyPress={handleKeyPress}
//             className="flex-1"
//           />
          
//           <Button
//             onClick={sendMessage}
//             disabled={(!newMessage.trim() && !selectedFile) || isUploading}
//             size="icon"
//           >
//             <Send className="h-4 w-4" />
//           </Button>
//         </div>
//       </div>
//     </div>
//   );
// };

// src/components/consultation/ConsultationChat.tsx
'use client';

import React, { useState, useEffect, useRef } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { ScrollArea } from '@/components/ui/scroll-area';
import { useToast } from '@/components/ui/use-toast';
import { collection, addDoc, query, where, orderBy, onSnapshot, serverTimestamp } from 'firebase/firestore';
import { db } from '@/lib/firebase/config';
import { Send, X, MessageSquare, Loader2 } from 'lucide-react';

interface ConsultationChatProps {
  appointmentId: string;
  userId: string;
  onClose: () => void;
}

export const ConsultationChat: React.FC<ConsultationChatProps> = ({
  appointmentId,
  userId,
  onClose,
}) => {
  const { toast } = useToast();
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const [messages, setMessages] = useState<any[]>([]);
  const [newMessage, setNewMessage] = useState('');
  const [isLoading, setIsLoading] = useState(true);

  // ✅ Subscribe to real-time messages from Firestore
  useEffect(() => {
    const q = query(
      collection(db, 'consultationChat'),
      where('appointmentId', '==', appointmentId),
      orderBy('timestamp', 'asc')
    );

    const unsubscribe = onSnapshot(q, (snapshot) => {
      const msgs = snapshot.docs.map(doc => ({
        messageId: doc.id,
        ...doc.data()
      }));
      setMessages(msgs);
      setIsLoading(false);
      scrollToBottom();
    });

    return () => unsubscribe();
  }, [appointmentId]);

  const scrollToBottom = () => {
    setTimeout(() => {
      messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, 100);
  };

  // ✅ Send message to Firestore
  const sendMessage = async () => {
    if (!newMessage.trim()) return;

    try {
      await addDoc(collection(db, 'consultationChat'), {
        appointmentId,
        senderId: userId,
        message: newMessage.trim(),
        timestamp: new Date().toISOString(),
        read: false,
      });

      setNewMessage('');
    } catch (error: any) {
      console.error('Error sending message:', error);
      toast({
        title: 'Error',
        description: 'Failed to send message',
        variant: 'destructive',
      });
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  const formatTime = (timestamp: string) => {
    if (!timestamp) return '';
    return new Date(timestamp).toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  return (
    <div className="h-full flex flex-col bg-white">
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b">
        <div className="flex items-center space-x-2">
          <MessageSquare className="h-5 w-5 text-blue-600" />
          <h2 className="text-lg font-semibold">Chat</h2>
          <span className="text-xs text-gray-500">({messages.length} messages)</span>
        </div>
        <Button variant="ghost" size="icon" onClick={onClose}>
          <X className="h-4 w-4" />
        </Button>
      </div>

      {/* Messages */}
      <ScrollArea className="flex-1 p-4">
        {isLoading ? (
          <div className="flex justify-center py-8">
            <Loader2 className="h-6 w-6 animate-spin" />
          </div>
        ) : messages.length === 0 ? (
          <div className="text-center text-gray-500 py-8">
            <MessageSquare className="h-12 w-12 mx-auto mb-2 opacity-50" />
            <p>No messages yet</p>
            <p className="text-sm">Start the conversation</p>
          </div>
        ) : (
          <div className="space-y-3">
            {messages.map((msg) => (
              <div
                key={msg.messageId}
                className={`flex ${msg.senderId === userId ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-[80%] rounded-lg px-4 py-2 ${
                    msg.senderId === userId
                      ? 'bg-blue-600 text-white'
                      : 'bg-gray-100 text-gray-900'
                  }`}
                >
                  <p className="text-sm">{msg.message}</p>
                  <p className={`text-xs mt-1 ${
                    msg.senderId === userId ? 'text-blue-200' : 'text-gray-500'
                  }`}>
                    {formatTime(msg.timestamp)}
                  </p>
                </div>
              </div>
            ))}
            <div ref={messagesEndRef} />
          </div>
        )}
      </ScrollArea>

      {/* Input */}
      <div className="p-4 border-t">
        <div className="flex items-center space-x-2">
          <Input
            placeholder="Type a message..."
            value={newMessage}
            onChange={(e) => setNewMessage(e.target.value)}
            onKeyPress={handleKeyPress}
            className="flex-1"
          />
          <Button onClick={sendMessage} disabled={!newMessage.trim()} size="icon">
            <Send className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </div>
  );
};