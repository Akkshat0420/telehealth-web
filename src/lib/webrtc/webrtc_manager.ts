// src/lib/webrtc/webrtc_manager.ts

import { doc, setDoc, onSnapshot, collection, addDoc, deleteDoc } from 'firebase/firestore';
import { db } from '../firebase/config';

function getIceServers(): RTCIceServer[] {
  const servers: RTCIceServer[] = [
    {
      urls: [
        'stun:stun.l.google.com:19302',
        'stun:stun1.l.google.com:19302',
      ],
    },
  ];

  const turnUrl = process.env.NEXT_PUBLIC_TURN_SERVER_URL;
  const turnUsername = process.env.NEXT_PUBLIC_TURN_SERVER_USERNAME;
  const turnCredential = process.env.NEXT_PUBLIC_TURN_SERVER_CREDENTIAL;

  if (turnUrl && turnUsername && turnCredential) {
    servers.push({
      urls: turnUrl,
      username: turnUsername,
      credential: turnCredential,
    });
  }

  return servers;
}

export class WebRTCManager {
  public peerConnection: RTCPeerConnection;
  private localStream: MediaStream | null = null;
  private remoteStream: MediaStream | null = null;
  private appointmentId: string;
  private userId: string;
  private role: 'doctor' | 'patient';
  private screenStream: MediaStream | null = null;

  constructor(appointmentId: string, userId: string, role: 'doctor' | 'patient') {
    this.appointmentId = appointmentId;
    this.userId = userId;
    this.role = role;

    const config: RTCConfiguration = {
      iceServers: getIceServers(),
    };

    this.peerConnection = new RTCPeerConnection(config);
    this.setupPeerConnectionListeners();
  }

  private setupPeerConnectionListeners() {
    this.peerConnection.onicecandidate = (event) => {
      if (event.candidate) {
        this.sendIceCandidate(event.candidate);
      }
    };

    this.peerConnection.ontrack = (event) => {
      if (event.streams && event.streams[0]) {
        this.remoteStream = event.streams[0];
      }
    };

    this.peerConnection.onconnectionstatechange = () => {
      console.log('Connection state:', this.peerConnection.connectionState);
    };

    this.peerConnection.oniceconnectionstatechange = () => {
      console.log('ICE connection state:', this.peerConnection.iceConnectionState);
    };
  }

  async initializeMediaStream(videoEnabled: boolean = true, audioEnabled: boolean = true) {
    if (typeof window === 'undefined' || typeof navigator === 'undefined') {
      throw new Error('Media devices are only available in browser environment');
    }

    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      throw new Error(
        'Camera access requires HTTPS or localhost. Please use http://localhost:3000'
      );
    }

    try {
      console.log('🔵 Requesting media devices...');

      this.localStream = await navigator.mediaDevices.getUserMedia({
        video: videoEnabled ? {
          width: { ideal: 1280 },
          height: { ideal: 720 },
          facingMode: 'user',
        } : false,
        audio: audioEnabled ? {
          echoCancellation: true,
          noiseSuppression: true,
          autoGainControl: true,
        } : false,
      });

      console.log('✅ Media stream obtained');

      this.localStream.getTracks().forEach((track) => {
        if (this.localStream) {
          this.peerConnection.addTrack(track, this.localStream);
        }
      });

      return this.localStream;
    } catch (error: any) {
      console.error('❌ Error accessing media devices:', error);

      if (error.name === 'NotAllowedError') {
        throw new Error('Camera/microphone access was denied. Please allow access in your browser settings.');
      } else if (error.name === 'NotFoundError') {
        throw new Error('No camera or microphone found. Please connect a camera and microphone.');
      } else if (error.name === 'NotReadableError') {
        throw new Error('Camera is in use by another application. Please close other apps.');
      } else if (error.name === 'SecurityError') {
        throw new Error('Camera access requires HTTPS or localhost. Please use http://localhost:3000');
      }

      throw error;
    }
  }

  async createOffer() {
    try {
      const callDoc = doc(db, 'calls', this.appointmentId);
      const offer = await this.peerConnection.createOffer({
        offerToReceiveAudio: true,
        offerToReceiveVideo: true,
      });
      await this.peerConnection.setLocalDescription(offer);

      await setDoc(callDoc, {
        offer: { type: offer.type, sdp: offer.sdp },
        createdBy: this.userId,
        createdAt: new Date().toISOString(),
      });

      onSnapshot(callDoc, (snapshot) => {
        const data = snapshot.data();
        if (data?.answer && !this.peerConnection.currentRemoteDescription) {
          const answer = new RTCSessionDescription(data.answer);
          this.peerConnection.setRemoteDescription(answer);
        }
      });

      this.listenForIceCandidates();
    } catch (error) {
      console.error('Error creating offer:', error);
      throw error;
    }
  }

  async answerCall() {
    try {
      const callDoc = doc(db, 'calls', this.appointmentId);

      onSnapshot(callDoc, async (snapshot) => {
        const data = snapshot.data();
        if (data?.offer && !this.peerConnection.currentRemoteDescription) {
          await this.peerConnection.setRemoteDescription(
            new RTCSessionDescription(data.offer)
          );

          const answer = await this.peerConnection.createAnswer();
          await this.peerConnection.setLocalDescription(answer);

          await setDoc(callDoc, {
            answer: { type: answer.type, sdp: answer.sdp }
          }, { merge: true });
        }
      });

      this.listenForIceCandidates();
    } catch (error) {
      console.error('Error answering call:', error);
      throw error;
    }
  }

  private async sendIceCandidate(candidate: RTCIceCandidate) {
    try {
      await addDoc(
        collection(db, 'calls', this.appointmentId, 'iceCandidates'),
        {
          candidate: candidate.toJSON(),
          senderId: this.userId,
          timestamp: new Date().toISOString(),
        }
      );
    } catch (error) {
      console.error('Error sending ICE candidate:', error);
    }
  }

  private listenForIceCandidates() {
    const iceCandidatesRef = collection(db, 'calls', this.appointmentId, 'iceCandidates');
    onSnapshot(iceCandidatesRef, (snapshot) => {
      snapshot.docChanges().forEach((change) => {
        if (change.type === 'added') {
          const data = change.doc.data();
          if (data['senderId'] !== this.userId) {
            this.peerConnection.addIceCandidate(new RTCIceCandidate(data['candidate']));
          }
        }
      });
    });
  }

  toggleVideo() {
    if (this.localStream) {
      const videoTrack = this.localStream.getVideoTracks()[0];
      if (videoTrack) videoTrack.enabled = !videoTrack.enabled;
    }
  }

  toggleAudio() {
    if (this.localStream) {
      const audioTrack = this.localStream.getAudioTracks()[0];
      if (audioTrack) audioTrack.enabled = !audioTrack.enabled;
    }
  }

  // ✅ ADDED: Screen sharing
  async shareScreen() {
    try {
      console.log('🔵 Starting screen share...');
      
      this.screenStream = await navigator.mediaDevices.getDisplayMedia({
        video: true,
      });

      const videoTrack = this.screenStream.getVideoTracks()[0];
      const sender = this.peerConnection
        .getSenders()
        .find((s) => s.track?.kind === 'video');

      if (sender) {
        sender.replaceTrack(videoTrack);
        console.log('✅ Screen sharing started');
      }

      // When user stops screen sharing
      videoTrack.onended = () => {
        this.stopScreenShare();
      };
    } catch (error) {
      console.error('❌ Error sharing screen:', error);
      throw error;
    }
  }

  // ✅ ADDED: Stop screen sharing
  async stopScreenShare() {
    if (this.screenStream) {
      this.screenStream.getTracks().forEach(track => track.stop());
      this.screenStream = null;
    }

    // Revert to camera
    if (this.localStream) {
      const videoTrack = this.localStream.getVideoTracks()[0];
      const sender = this.peerConnection
        .getSenders()
        .find((s) => s.track?.kind === 'video');
      
      if (sender && videoTrack) {
        sender.replaceTrack(videoTrack);
      }
    }
    console.log('🔵 Screen sharing stopped');
  }

  // ✅ ADDED: Get connection stats for network quality display
  async getConnectionStats(): Promise<any> {
    try {
      const stats = await this.peerConnection.getStats();
      const result: any[] = [];
      
      stats.forEach((report: any) => {
        result.push(report);
      });

      return result;
    } catch (error) {
      console.error('Error getting stats:', error);
      return [];
    }
  }

  getLocalStream(): MediaStream | null {
    return this.localStream;
  }

  getRemoteStream(): MediaStream | null {
    return this.remoteStream;
  }

  getConnectionState(): string {
    return this.peerConnection.connectionState;
  }

  async endCall() {
    console.log('🔵 Ending call...');
    
    // Stop screen sharing if active
    if (this.screenStream) {
      this.screenStream.getTracks().forEach(track => track.stop());
    }

    // Stop local stream
    if (this.localStream) {
      this.localStream.getTracks().forEach((track) => track.stop());
    }

    // Close peer connection
    this.peerConnection.close();

    // Clean up Firestore
    try {
      await deleteDoc(doc(db, 'calls', this.appointmentId));
      console.log('✅ Call data cleaned up');
    } catch (error) {
      console.error('Error cleaning up call data:', error);
    }
  }
}