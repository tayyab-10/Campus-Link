import React, { useState, useEffect, useRef } from 'react';
import { Button, message, Space, Typography } from 'antd';
import { AudioOutlined, StopOutlined, CloseOutlined } from '@ant-design/icons';

const { Text } = Typography;

const VoiceRecorder = ({ onComplete, onCancel }) => {
  const [isRecording, setIsRecording] = useState(false);
  const [elapsedTime, setElapsedTime] = useState(0);
  const mediaRecorder = useRef(null);
  const audioChunks = useRef([]);
  const timerRef = useRef(null);

  const startRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      mediaRecorder.current = new MediaRecorder(stream);
      mediaRecorder.current.start();
      
      mediaRecorder.current.ondataavailable = (e) => {
        audioChunks.current.push(e.data);
      };
      
      setIsRecording(true);
      setElapsedTime(0);
      timerRef.current = setInterval(() => {
        setElapsedTime(prev => prev + 1);
      }, 1000);
    } catch (error) {
      console.error("Error accessing microphone:", error);
      message.error("Microphone access denied");
    }
  };

  const stopRecording = () => {
    if (mediaRecorder.current) {
      mediaRecorder.current.stop();
      mediaRecorder.current.stream.getTracks().forEach(track => track.stop());
      clearInterval(timerRef.current);
      
      mediaRecorder.current.onstop = () => {
        const audioBlob = new Blob(audioChunks.current, { type: 'audio/webm' });
        const audioFile = new File([audioBlob], `voice-message-${Date.now()}.webm`, {
          type: 'audio/webm'
        });
        onComplete(audioFile);
        audioChunks.current = [];
      };
    }
  };

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
  };

  return (
    <div className="voice-recorder">
      <Space>
        {isRecording ? (
          <>
            <Button 
              type="primary" 
              danger 
              icon={<AudioOutlined />} 
              onClick={stopRecording}
              shape="circle"
            />
            <Text strong>{formatTime(elapsedTime)}</Text>
            <div className="recording-indicator">
              <div className="pulse"></div>
              <span>Recording</span>
            </div>
          </>
        ) : (
          <>
            <Button 
              type="primary" 
              icon={<AudioOutlined />} 
              onClick={startRecording}
              shape="circle"
            />
            <Text>Press to record</Text>
          </>
        )}
        <Button onClick={onCancel}>Cancel</Button>
      </Space>
    </div>
  );
};

export default VoiceRecorder;