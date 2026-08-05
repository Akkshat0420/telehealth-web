// src/components/consultation/ConsultationRoom.tsx
'use client';

import React, { useEffect, useRef, useState, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import { WebRTCManager } from '@/lib/webrtc/webrtc_manager';
import { AppointmentService } from '@/lib/services/appointment_service';
import { ConsultationNotes } from './ConsultationNotes';
import { ConsultationChat } from './ConsultationChat';
import { PrescriptionBuilder } from './PrescriptionBuilder';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from '@/components/ui/tooltip';
import { useToast } from '@/components/ui/use-toast';
import {
  Mic,
  MicOff,
  Video,
  VideoOff,
  Monitor,
  MonitorOff,
  PhoneOff,
  MessageSquare,
  FileText,
  Pill,
  Clock,
  Wifi,
  WifiOff,
  Maximize,
  Minimize,
  Settings,
  Users,
  AlertTriangle,
  Signal,
  SignalLow,
  SignalMedium,
  SignalHigh,
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface ConsultationRoomProps {
  appointmentId: string;
  userId: string;
  role: 'doctor' | 'patient';
  userName: string;
  onEndCall: () => void;
}

export const ConsultationRoom: React.FC<ConsultationRoomProps> = ({
  appointmentId,
  userId,
  role,
  userName,
  onEndCall,
}) => {
  const router = useRouter();
  const { toast } = useToast();
  const localVideoRef = useRef<HTMLVideoElement>(null);
  const remoteVideoRef = useRef<HTMLVideoElement>(null);

  const [webrtcManager, setWebrtcManager] = useState<WebRTCManager | null>(null);
  const [isVideoOn, setIsVideoOn] = useState(true);
  const [isAudioOn, setIsAudioOn] = useState(true);
  const [isScreenSharing, setIsScreenSharing] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [callDuration, setCallDuration] = useState(0);
  const [connectionStatus, setConnectionStatus] = useState<'connecting' | 'connected' | 'reconnecting' | 'disconnected'>('connecting');
  const [showChat, setShowChat] = useState(false);
  const [showNotes, setShowNotes] = useState(false);
  const [showPrescription, setShowPrescription] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  const [isRemoteVideoReady, setIsRemoteVideoReady] = useState(false);
  const [networkStats, setNetworkStats] = useState({
    bitrate: 0,
    packetLoss: 0,
    jitter: 0,
    latency: 0,
    quality: 'good' as 'excellent' | 'good' | 'fair' | 'poor',
  });

  useEffect(() => {
    initializeWebRTC();
    return () => {
      webrtcManager?.endCall();
    };
  }, []);

  useEffect(() => {
    const timer = setInterval(() => {
      if (connectionStatus === 'connected') {
        setCallDuration(prev => prev + 1);
      }
      if (webrtcManager) {
        updateNetworkStats();
      }
    }, 1000);

    return () => clearInterval(timer);
  }, [connectionStatus, webrtcManager]);

  // In src/components/consultation/ConsultationRoom.tsx
// Find the initializeWebRTC function and update it:

// src/components/consultation/ConsultationRoom.tsx

const initializeWebRTC = async () => {
  try {
    console.log('🔵 Initializing WebRTC...');
    
    // ✅ Check if running on localhost or HTTPS
    if (typeof window !== 'undefined' && window.location.protocol !== 'https:' && window.location.hostname !== 'localhost') {
      toast({
        title: 'Camera Not Available',
        description: 'Camera access requires localhost or HTTPS. Please use http://localhost:3000',
        variant: 'destructive',
      });
      return;
    }

    const manager = new WebRTCManager(appointmentId, userId, role);
    
    try {
      // Try to get media stream
      await manager.initializeMediaStream(true, true);
    } catch (mediaError: any) {
      console.error('Media error:', mediaError);
      toast({
        title: 'Camera Error',
        description: mediaError.message || 'Failed to access camera',
        variant: 'destructive',
      });
      
      // Try audio only as fallback
      try {
        toast({
          title: 'Trying Audio Only',
          description: 'Joining with audio only...',
        });
        await manager.initializeMediaStream(false, true);
        setIsVideoOn(false);
      } catch (audioError) {
        toast({
          title: 'Cannot Join',
          description: 'Please check your camera/microphone permissions',
          variant: 'destructive',
        });
        return;
      }
    }

    setWebrtcManager(manager);

    if (localVideoRef.current && manager.getLocalStream()) {
      localVideoRef.current.srcObject = manager.getLocalStream();
    }

    // Listen for remote stream
    manager.peerConnection.ontrack = (event) => {
      if (remoteVideoRef.current && event.streams?.[0]) {
        remoteVideoRef.current.srcObject = event.streams[0];
        setIsRemoteVideoReady(true);
      }
    };

    // Monitor connection
    manager.peerConnection.onconnectionstatechange = () => {
      const state = manager.peerConnection.connectionState;
      setConnectionStatus(
        state === 'connected' ? 'connected' :
        state === 'connecting' ? 'connecting' :
        state === 'disconnected' ? 'reconnecting' : 'disconnected'
      );
    };

    // Start signaling
    if (role === 'doctor') {
      await manager.createOffer();
    } else {
      await manager.answerCall();
    }

  } catch (error: any) {
    console.error('Failed to initialize WebRTC:', error);
    toast({
      title: 'Connection Failed',
      description: error.message || 'Could not establish video connection',
      variant: 'destructive',
    });
  }
};

  const updateNetworkStats = useCallback(async () => {
    if (!webrtcManager) return;

    try {
      const stats = await webrtcManager.getConnectionStats();
      let bitrate = 0;
      let packetLoss = 0;
      let jitter = 0;
      let latency = 0;

      stats.forEach((report: any) => {
        if (report.type === 'inbound-rtp' && report.kind === 'video') {
          if (report.bytesReceived && report.timestamp) {
            bitrate = (report.bytesReceived * 8) / 1000;
          }
          if (report.packetsLost !== undefined && report.packetsReceived) {
            packetLoss = (report.packetsLost / (report.packetsReceived + report.packetsLost)) * 100;
          }
          if (report.jitter) {
            jitter = report.jitter * 1000;
          }
        }
        if (report.type === 'candidate-pair' && report.state === 'succeeded') {
          if (report.currentRoundTripTime) {
            latency = report.currentRoundTripTime * 1000;
          }
        }
      });

      // Determine quality
      let quality: 'excellent' | 'good' | 'fair' | 'poor' = 'good';
      if (packetLoss < 1 && latency < 100 && bitrate > 500) quality = 'excellent';
      else if (packetLoss < 3 && latency < 200 && bitrate > 200) quality = 'good';
      else if (packetLoss < 5 && latency < 500) quality = 'fair';
      else quality = 'poor';

      setNetworkStats({ bitrate, packetLoss, jitter, latency, quality });
    } catch (error) {
      console.error('Error getting network stats:', error);
    }
  }, [webrtcManager]);

  const handleToggleVideo = () => {
    webrtcManager?.toggleVideo();
    setIsVideoOn(!isVideoOn);
  };

  const handleToggleAudio = () => {
    webrtcManager?.toggleAudio();
    setIsAudioOn(!isAudioOn);
  };

  const handleScreenShare = async () => {
    if (!webrtcManager) return;

    if (isScreenSharing) {
      const peerConnection = (webrtcManager as any).peerConnection as RTCPeerConnection | undefined;
      const localVideoTrack = webrtcManager.getLocalStream()?.getVideoTracks()[0];

      if (peerConnection && localVideoTrack) {
        const sender = peerConnection.getSenders().find((s) => s.track?.kind === 'video');
        const currentTrack = sender?.track;

        if (sender) {
          sender.replaceTrack(localVideoTrack);
        }

        if (currentTrack) {
          currentTrack.stop();
        }
      }

      setIsScreenSharing(false);
    } else {
      await webrtcManager.shareScreen();
      setIsScreenSharing(true);
    }
  };

  const handleEndCall = async () => {
    if (window.confirm('Are you sure you want to end the consultation?')) {
      await webrtcManager?.endCall();
      onEndCall();
    }
  };

  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen();
      setIsFullscreen(true);
    } else {
      document.exitFullscreen();
      setIsFullscreen(false);
    }
  };

  const formatDuration = (seconds: number) => {
    const hrs = Math.floor(seconds / 3600);
    const mins = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;
    if (hrs > 0) {
      return `${hrs.toString().padStart(2, '0')}:${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
    }
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const getQualityIcon = () => {
    switch (networkStats.quality) {
      case 'excellent':
        return <SignalHigh className="h-4 w-4 text-green-400" />;
      case 'good':
        return <SignalMedium className="h-4 w-4 text-green-400" />;
      case 'fair':
        return <SignalLow className="h-4 w-4 text-yellow-400" />;
      case 'poor':
        return <Signal className="h-4 w-4 text-red-400" />;
    }
  };

  const getConnectionStatusColor = () => {
    switch (connectionStatus) {
      case 'connected':
        return 'bg-green-500';
      case 'connecting':
        return 'bg-yellow-500';
      case 'reconnecting':
        return 'bg-orange-500 animate-pulse';
      case 'disconnected':
        return 'bg-red-500 animate-pulse';
    }
  };

  return (
    <div className="h-screen bg-gray-900 flex flex-col">
      {/* Main Video Area */}
      <div className="flex-1 relative overflow-hidden">
        {/* Remote Video (Main) */}
        <video
          ref={remoteVideoRef}
          autoPlay
          playsInline
          className={`w-full h-full object-cover ${isRemoteVideoReady ? '' : 'hidden'}`}
        />

        {/* No Remote Video Placeholder */}
        {!isRemoteVideoReady && (
          <div className="absolute inset-0 flex items-center justify-center bg-gray-800">
            <div className="text-center text-white">
              <Users className="h-20 w-20 mx-auto mb-4 text-gray-600" />
              <h3 className="text-xl font-semibold mb-2">
                Waiting for {role === 'doctor' ? 'patient' : 'doctor'} to join
              </h3>
              <p className="text-gray-400">
                The consultation will begin when both participants are connected
              </p>
              {connectionStatus === 'connecting' && (
                <div className="mt-4 flex items-center justify-center space-x-2">
                  <div className="h-2 w-2 bg-blue-500 rounded-full animate-bounce" />
                  <div className="h-2 w-2 bg-blue-500 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }} />
                  <div className="h-2 w-2 bg-blue-500 rounded-full animate-bounce" style={{ animationDelay: '0.4s' }} />
                </div>
              )}
            </div>
          </div>
        )}

        {/* Local Video (Picture-in-Picture) */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          className="absolute bottom-4 right-4 w-64 h-48 rounded-xl overflow-hidden border-2 border-gray-700 shadow-2xl hover:border-blue-500 transition-colors cursor-pointer"
          onClick={() => {
            // Swap videos
            const temp = localVideoRef.current?.srcObject;
            if (localVideoRef.current && remoteVideoRef.current) {
              localVideoRef.current.srcObject = remoteVideoRef.current.srcObject;
             // remoteVideoRef.current.srcObject = temp;
            }
          }}
        >
          <video
            ref={localVideoRef}
            autoPlay
            playsInline
            muted
            className="w-full h-full object-cover"
          />
          <div className="absolute bottom-2 left-2 bg-black/50 px-2 py-1 rounded text-xs text-white">
            You
          </div>
        </motion.div>

        {/* Connection Status Overlay */}
        <div className="absolute top-4 left-4 flex items-center space-x-3">
          <div className={`flex items-center space-x-2 bg-black/60 backdrop-blur-sm px-3 py-1.5 rounded-full`}>
            <div className={`h-2 w-2 rounded-full ${getConnectionStatusColor()}`} />
            <span className="text-white text-sm capitalize">
              {connectionStatus}
            </span>
          </div>

          {/* Network Quality */}
          <div className="flex items-center space-x-2 bg-black/60 backdrop-blur-sm px-3 py-1.5 rounded-full">
            {getQualityIcon()}
            <span className="text-white text-xs">
              {networkStats.quality === 'excellent' ? 'HD' : networkStats.quality.toUpperCase()}
            </span>
          </div>
        </div>

        {/* Network Stats */}
        <div className="absolute top-4 left-1/2 transform -translate-x-1/2 bg-black/60 backdrop-blur-sm px-4 py-1.5 rounded-full">
          <div className="flex items-center space-x-4 text-xs text-white">
            <span>{networkStats.bitrate.toFixed(0)} kbps</span>
            <span className="text-gray-400">|</span>
            <span>Loss: {networkStats.packetLoss.toFixed(1)}%</span>
            <span className="text-gray-400">|</span>
            <span>Lat: {networkStats.latency.toFixed(0)}ms</span>
          </div>
        </div>

        {/* Call Duration */}
        <div className="absolute top-4 right-4 bg-black/60 backdrop-blur-sm px-3 py-1.5 rounded-full">
          <div className="flex items-center space-x-2 text-white">
            <Clock className="h-4 w-4" />
            <span className="text-sm">{formatDuration(callDuration)}</span>
          </div>
        </div>

        {/* Participant Name */}
        <div className="absolute bottom-4 left-4 bg-black/60 backdrop-blur-sm px-3 py-1.5 rounded-full">
          <span className="text-white text-sm">{userName}</span>
          <span className="text-gray-400 text-xs ml-2 capitalize">({role})</span>
        </div>

        {/* Screen Share Indicator */}
        {isScreenSharing && (
          <div className="absolute top-20 left-1/2 transform -translate-x-1/2 bg-blue-600 px-4 py-2 rounded-full">
            <span className="text-white text-sm">Screen sharing is active</span>
          </div>
        )}

        {/* Connection Error */}
        {connectionStatus === 'disconnected' && (
          <div className="absolute inset-0 bg-black/80 flex items-center justify-center">
            <div className="text-center text-white">
              <AlertTriangle className="h-16 w-16 mx-auto mb-4 text-red-500" />
              <h3 className="text-xl font-semibold mb-2">Connection Lost</h3>
              <p className="text-gray-400 mb-4">
                Trying to reconnect...
              </p>
              <Button onClick={() => window.location.reload()}>
                Reconnect
              </Button>
            </div>
          </div>
        )}
      </div>

      {/* Control Bar */}
      <div className="bg-gray-800/95 backdrop-blur-sm border-t border-gray-700 p-4">
        <div className="flex items-center justify-between max-w-6xl mx-auto">
          {/* Left Controls */}
          <div className="flex items-center space-x-3">
            <TooltipProvider>
              <Tooltip>
                <TooltipTrigger asChild>
                  <Button
                    variant={isAudioOn ? 'secondary' : 'destructive'}
                    size="icon"
                    onClick={handleToggleAudio}
                    className={`rounded-full h-12 w-12 ${
                      isAudioOn ? 'bg-gray-700 hover:bg-gray-600' : 'bg-red-600 hover:bg-red-700'
                    }`}
                  >
                    {isAudioOn ? (
                      <Mic className="h-5 w-5 text-white" />
                    ) : (
                      <MicOff className="h-5 w-5 text-white" />
                    )}
                  </Button>
                </TooltipTrigger>
                <TooltipContent>
                  <p>{isAudioOn ? 'Mute' : 'Unmute'}</p>
                </TooltipContent>
              </Tooltip>
            </TooltipProvider>

            <TooltipProvider>
              <Tooltip>
                <TooltipTrigger asChild>
                  <Button
                    variant={isVideoOn ? 'secondary' : 'destructive'}
                    size="icon"
                    onClick={handleToggleVideo}
                    className={`rounded-full h-12 w-12 ${
                      isVideoOn ? 'bg-gray-700 hover:bg-gray-600' : 'bg-red-600 hover:bg-red-700'
                    }`}
                  >
                    {isVideoOn ? (
                      <Video className="h-5 w-5 text-white" />
                    ) : (
                      <VideoOff className="h-5 w-5 text-white" />
                    )}
                  </Button>
                </TooltipTrigger>
                <TooltipContent>
                  <p>{isVideoOn ? 'Turn off camera' : 'Turn on camera'}</p>
                </TooltipContent>
              </Tooltip>
            </TooltipProvider>

            <TooltipProvider>
              <Tooltip>
                <TooltipTrigger asChild>
                  <Button
                    variant="secondary"
                    size="icon"
                    onClick={handleScreenShare}
                    className={`rounded-full h-12 w-12 ${
                      isScreenSharing ? 'bg-blue-600 hover:bg-blue-700' : 'bg-gray-700 hover:bg-gray-600'
                    }`}
                  >
                    {isScreenSharing ? (
                      <MonitorOff className="h-5 w-5 text-white" />
                    ) : (
                      <Monitor className="h-5 w-5 text-white" />
                    )}
                  </Button>
                </TooltipTrigger>
                <TooltipContent>
                  <p>{isScreenSharing ? 'Stop sharing' : 'Share screen'}</p>
                </TooltipContent>
              </Tooltip>
            </TooltipProvider>

            <TooltipProvider>
              <Tooltip>
                <TooltipTrigger asChild>
                  <Button
                    variant="secondary"
                    size="icon"
                    onClick={toggleFullscreen}
                    className="rounded-full h-12 w-12 bg-gray-700 hover:bg-gray-600"
                  >
                    {isFullscreen ? (
                      <Minimize className="h-5 w-5 text-white" />
                    ) : (
                      <Maximize className="h-5 w-5 text-white" />
                    )}
                  </Button>
                </TooltipTrigger>
                <TooltipContent>
                  <p>{isFullscreen ? 'Exit fullscreen' : 'Fullscreen'}</p>
                </TooltipContent>
              </Tooltip>
            </TooltipProvider>
          </div>

          {/* Center - End Call */}
          <div className="flex items-center space-x-3">
            <TooltipProvider>
              <Tooltip>
                <TooltipTrigger asChild>
                  <Button
                    variant="destructive"
                    size="icon"
                    onClick={handleEndCall}
                    className="rounded-full h-14 w-14 bg-red-600 hover:bg-red-700 shadow-lg"
                  >
                    <PhoneOff className="h-6 w-6 text-white" />
                  </Button>
                </TooltipTrigger>
                <TooltipContent>
                  <p>End consultation</p>
                </TooltipContent>
              </Tooltip>
            </TooltipProvider>
          </div>

          {/* Right Controls */}
          <div className="flex items-center space-x-3">
            {role === 'doctor' && (
              <>
                <TooltipProvider>
                  <Tooltip>
                    <TooltipTrigger asChild>
                      <Button
                        variant="secondary"
                        size="icon"
                        onClick={() => {
                          setShowNotes(!showNotes);
                          setShowPrescription(false);
                          setShowChat(false);
                        }}
                        className={`rounded-full h-12 w-12 ${
                          showNotes ? 'bg-blue-600 hover:bg-blue-700' : 'bg-gray-700 hover:bg-gray-600'
                        }`}
                      >
                        <FileText className="h-5 w-5 text-white" />
                      </Button>
                    </TooltipTrigger>
                    <TooltipContent>
                      <p>Clinical Notes</p>
                    </TooltipContent>
                  </Tooltip>
                </TooltipProvider>

                <TooltipProvider>
                  <Tooltip>
                    <TooltipTrigger asChild>
                      <Button
                        variant="secondary"
                        size="icon"
                        onClick={() => {
                          setShowPrescription(!showPrescription);
                          setShowNotes(false);
                          setShowChat(false);
                        }}
                        className={`rounded-full h-12 w-12 ${
                          showPrescription ? 'bg-green-600 hover:bg-green-700' : 'bg-gray-700 hover:bg-gray-600'
                        }`}
                      >
                        <Pill className="h-5 w-5 text-white" />
                      </Button>
                    </TooltipTrigger>
                    <TooltipContent>
                      <p>Prescription</p>
                    </TooltipContent>
                  </Tooltip>
                </TooltipProvider>
              </>
            )}

            <TooltipProvider>
              <Tooltip>
                <TooltipTrigger asChild>
                  <Button
                    variant="secondary"
                    size="icon"
                    onClick={() => {
                      setShowChat(!showChat);
                      setShowNotes(false);
                      setShowPrescription(false);
                    }}
                    className={`rounded-full h-12 w-12 ${
                      showChat ? 'bg-purple-600 hover:bg-purple-700' : 'bg-gray-700 hover:bg-gray-600'
                    }`}
                  >
                    <MessageSquare className="h-5 w-5 text-white" />
                    {!showChat && (
                      <span className="absolute -top-1 -right-1 h-5 w-5 bg-red-500 rounded-full text-xs flex items-center justify-center">
                        2
                      </span>
                    )}
                  </Button>
                </TooltipTrigger>
                <TooltipContent>
                  <p>Chat</p>
                </TooltipContent>
              </Tooltip>
            </TooltipProvider>

            <TooltipProvider>
              <Tooltip>
                <TooltipTrigger asChild>
                  <Button
                    variant="secondary"
                    size="icon"
                    onClick={() => setShowSettings(!showSettings)}
                    className="rounded-full h-12 w-12 bg-gray-700 hover:bg-gray-600"
                  >
                    <Settings className="h-5 w-5 text-white" />
                  </Button>
                </TooltipTrigger>
                <TooltipContent>
                  <p>Settings</p>
                </TooltipContent>
              </Tooltip>
            </TooltipProvider>
          </div>
        </div>
      </div>

      {/* Sidebar Panels */}
      <AnimatePresence>
        {(showNotes || showPrescription || showChat || showSettings) && (
          <motion.div
            initial={{ x: 400, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: 400, opacity: 0 }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed right-0 top-0 bottom-0 w-96 bg-white shadow-2xl z-50 border-l"
          >
            {showNotes && role === 'doctor' && (
              <ConsultationNotes
                appointmentId={appointmentId}
                doctorId={userId}
                onClose={() => setShowNotes(false)}
              />
            )}
            {showPrescription && role === 'doctor' && (
              <PrescriptionBuilder
                appointmentId={appointmentId}
                onClose={() => setShowPrescription(false)}
              />
            )}
            {showChat && (
              <ConsultationChat
                appointmentId={appointmentId}
                userId={userId}
                onClose={() => setShowChat(false)}
              />
            )}
            {showSettings && (
              <div className="h-full flex flex-col">
                <div className="flex items-center justify-between p-4 border-b">
                  <h2 className="text-lg font-semibold">Settings</h2>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => setShowSettings(false)}
                  >
                    <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </Button>
                </div>
                <div className="flex-1 p-4 space-y-4">
                  <div>
                    <h3 className="font-medium mb-2">Video Quality</h3>
                    <div className="space-y-2">
                      {['Auto', 'High (720p)', 'Medium (480p)', 'Low (360p)'].map((quality) => (
                        <label key={quality} className="flex items-center space-x-2">
                          <input type="radio" name="quality" className="form-radio" defaultChecked={quality === 'Auto'} />
                          <span className="text-sm">{quality}</span>
                        </label>
                      ))}
                    </div>
                  </div>
                  <div>
                    <h3 className="font-medium mb-2">Audio</h3>
                    <div className="space-y-2">
                      <label className="flex items-center space-x-2">
                        <input type="checkbox" defaultChecked className="form-checkbox" />
                        <span className="text-sm">Noise suppression</span>
                      </label>
                      <label className="flex items-center space-x-2">
                        <input type="checkbox" defaultChecked className="form-checkbox" />
                        <span className="text-sm">Echo cancellation</span>
                      </label>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};