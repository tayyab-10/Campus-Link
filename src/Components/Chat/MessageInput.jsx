import React, { useState, useRef, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import * as ReactionActions from '../../Actions/ReactionActions';
import { 
  Input, Button, Upload, Avatar, Card, 
  Space, Tooltip, Divider, Badge, Tag,
  Popover, FloatButton, Skeleton, Empty,
  Popconfirm, Typography, List, message
} from 'antd';
import { 
  PaperClipOutlined, SendOutlined, SmileOutlined, 
  AudioOutlined, MoreOutlined, CheckOutlined,
  EditOutlined, DeleteOutlined, ClockCircleOutlined,
  ArrowDownOutlined, EyeOutlined
} from '@ant-design/icons';
import EmojiPicker from 'emoji-picker-react';
import { formatDistanceToNow } from 'date-fns';
import { CloseOutlined } from '@material-ui/icons';
import VoiceMessagePlayer from './VoiceMessagePlayer';
import FilePreview from './filePreview';
import VoiceRecorder from './VoiceRecorder';

const { TextArea } = Input;
const { Text, Paragraph } = Typography;

// Reaction Components
const ReactionPicker = ({ onSelect }) => (
  <div className="bg-white p-2 rounded-lg shadow-lg border flex space-x-2">
    {['👍', '❤️', '😂', '😮', '😢', '🙏'].map(emoji => (
      <span 
        key={emoji}
        className="text-xl cursor-pointer hover:scale-125 transition-transform"
        onClick={() => onSelect(emoji)}
      >
        {emoji}
      </span>
    ))}
  </div>
);

const MessageReactions = ({ reactions, onReact }) => {
  if (!reactions || reactions.length === 0) return null;

  return (
    <div className="flex space-x-1 mt-1">
      {reactions.map((reaction, i) => (
        <Tooltip 
          key={i} 
          title={reaction.users?.map(u => u.name).join(', ') || ''}
        >
          <span 
            className="text-sm cursor-pointer bg-gray-100 rounded-full px-2 py-0.5 hover:bg-gray-200"
            onClick={() => onReact(reaction.emoji)}
          >
            {reaction.emoji} {reaction.count > 1 ? reaction.count : ''}
          </span>
        </Tooltip>
      ))}
      <Popover content={<ReactionPicker onSelect={onReact} />} trigger="click">
        <span className="text-sm cursor-pointer bg-gray-100 rounded-full px-2 py-0.5 hover:bg-gray-200">
          +
        </span>
      </Popover>
    </div>
  );
};

const UltimateChat = ({ 
  messages = [],
  currentUser,
  onSend,
  onEdit,
  onDelete,
  loading = false,
  hasMore = false,
  loadMore = () => {}
}) => {
  const dispatch = useDispatch();
  // Use the correct reducer key as per your store setup (likely 'reactionReducer')
  const reactionState = useSelector(state => state.reactionReducer || state.reaction);



  // State
  const [inputText, setInputText] = useState('');
  const [attachments, setAttachments] = useState([]);
  const [showEmojiPicker, setShowEmojiPicker] = useState(false);
  const [showVoiceRecorder, setShowVoiceRecorder] = useState(false);
  const [editingMessage, setEditingMessage] = useState(null);
  const [isScrolled, setIsScrolled] = useState(false);
  
  // Refs
  const messagesEndRef = useRef(null);
  const containerRef = useRef(null);
  const inputRef = useRef(null);

  // Auto-scroll to bottom when new messages arrive
  useEffect(() => {
    if (!isScrolled) {
      scrollToBottom('auto');
    }
  }, [messages]);

  // Fetch reactions for all messages on mount or when messages change
  useEffect(() => {
    messages.forEach(msg => {
      dispatch(ReactionActions.fetchReactions(msg._id));
    });
    // eslint-disable-next-line
  }, [dispatch, messages.length]);

  const scrollToBottom = (behavior = 'smooth') => {
    messagesEndRef.current?.scrollIntoView({ behavior });
  };

  const handleScroll = () => {
    if (containerRef.current) {
      const { scrollTop, scrollHeight, clientHeight } = containerRef.current;
      setIsScrolled(scrollHeight - (scrollTop + clientHeight) > 100);
    }
  };

  // Message handlers
  const handleSend = async () => {
    if (!inputText.trim() && attachments.length === 0) {
      message.error('Cannot send an empty message!');
      return;
    }

    try {
      const formData = new FormData();
      formData.append("text", inputText || "");

      // Append each file
      attachments.forEach((attachment) => {
        formData.append("attachments", attachment.file);
      });

      await onSend(formData);

      setInputText('');
      setAttachments([]);
      setShowEmojiPicker(false);
      inputRef.current?.focus();
    } catch (error) {
      // Show backend error message if available
      const backendMsg = error?.response?.data?.message || error?.message || 'Failed to send message';
      message.error(backendMsg);
    }
  };

  const handleAttachment = (file) => {
    if (!file) return false;
    // Restrict to 5MB
    if (file.size > 5 * 1024 * 1024) {
      message.error('Attachment must be less than 5MB');
      return false;
    }
    const previewFile = {
      file,
      uid: `${Date.now()}-${file.name}`,
      name: file.name,
      type: file.type,
      size: file.size,
      url: URL.createObjectURL(file)
    };
    setAttachments(prev => [...prev, previewFile]);
    return false;
  };

  const removeAttachment = (file) => {
    URL.revokeObjectURL(file.url);
    setAttachments(prev => prev.filter(f => f.uid !== file.uid));
  }; 

  // Date formatting
  const formatDate = (dateString) => {
    const date = new Date(dateString);
    const today = new Date();
    const yesterday = new Date(today);
    yesterday.setDate(yesterday.getDate() - 1);

    if (date.toDateString() === today.toDateString()) return "Today";
    if (date.toDateString() === yesterday.toDateString()) return "Yesterday";
    
    return date.toLocaleDateString("en-US", {
      weekday: 'long',
      month: 'short',
      day: 'numeric'
    });
  };

  // Group messages by date
  const groupedMessages = messages.reduce((acc, message) => {
    const dateKey = formatDate(message.createdAt);
    if (!acc[dateKey]) acc[dateKey] = [];
    acc[dateKey].push(message);
    return acc;
  }, {});

  // Handle reaction
  const handleReact = (messageId, emoji) => {
    if (typeof dispatch === 'function' && typeof ReactionActions.addReaction === 'function') {
      dispatch(ReactionActions.addReaction(messageId, emoji));
    } else {
      console.error('Dispatch or addReaction is not a function!', { dispatch, addReaction: ReactionActions.addReaction });
    }
  };

  // Remove reaction action
  const handleRemoveReaction = (messageId, emoji) => {
    // You can create a removeReaction action in ReactionActions.js if not present
    // For now, call addReaction again to toggle (as per your backend logic)
    dispatch(ReactionActions.addReaction(messageId, emoji));
  };

  // Render individual message
  const renderMessage = (msg) => {
    const isSender = msg.userId?._id === currentUser._id;
    const isEditing = editingMessage?._id === msg._id;

    // Get reactions for this message from redux if available
    const messageWithReactions = reactionState?.messages && Array.isArray(reactionState.messages)
      ? reactionState.messages.find(m => m._id === msg._id) || msg
      : msg;

    return (
      <div 
        className={`flex mb-3 px-2 group ${isSender ? 'justify-end' : 'justify-start'}`}
        key={msg._id}
      >
        {!isSender && (
          <div className="self-end mr-2 mb-1">
            <Avatar
              size={36}
              src={msg.userId?.avatar?.url}
              className="border-2 border-blue-200"
            />
          </div>
        )}

        <div className={`max-w-[85%] md:max-w-[65%]`}>
          {!isSender && (
            <Text strong className="block text-xs text-gray-500 mb-1">
              {msg.userId?.name}
            </Text>
          )}

          <div className="relative">
            <Card
              bordered={false}
              className={`rounded-2xl p-3 ${
                isSender 
                  ? 'bg-blue-500 text-white rounded-tr-none' 
                  : 'bg-white border border-gray-200 rounded-tl-none'
              }`}
            >
              {isEditing ? (
                <div className="space-y-2">
                  <TextArea
                    value={editingMessage.text}
                    onChange={(e) => setEditingMessage({
                      ...editingMessage,
                      text: e.target.value
                    })}
                    autoSize={{ minRows: 1, maxRows: 4 }}
                  />
                  <Space>
                    <Button 
                      type="primary" 
                      size="small" 
                      onClick={async () => {
                        await onEdit(editingMessage._id, {
                          text: editingMessage.text
                        });
                        setEditingMessage(null);
                      }}
                    >
                      Save
                    </Button>
                    <Button 
                      size="small" 
                      onClick={() => setEditingMessage(null)}
                    >
                      Cancel
                    </Button>
                  </Space>
                </div>
              ) : (
                <>
                  {msg.text && (
                    <Paragraph className={`mb-0 ${isSender ? 'text-white' : 'text-gray-800'}`}>
                      {msg.text}
                    </Paragraph>
                  )}

                  {msg.attachments?.length > 0 && (
                    <div className="mt-2 space-y-2">
                      {msg.attachments.map((file) => (
                        <div key={file.public_id || file.uid}>
                          {file.type?.includes('audio') ? (
                            <VoiceMessagePlayer audioUrl={file.url} />
                          ) : (
                            <a 
                              href={file.url} 
                              target="_blank" 
                              rel="noopener noreferrer"
                              className="block"
                            >
                              <FilePreview file={file} />
                            </a>
                          )}
                        </div>
                      ))}
                    </div>
                  )}

                  {/* Message Reactions */}
                  {messageWithReactions.reactions && messageWithReactions.reactions.length > 0 && (
                    <MessageReactions 
                      reactions={messageWithReactions.reactions}
                      onReact={(emoji) => handleReact(msg._id, emoji)}
                    />
                  )}
                </>
              )}

              <div className={`flex items-center mt-1 justify-end space-x-1 ${
                isSender ? 'text-blue-100' : 'text-gray-400'
              }`}>
                <span className="text-xs">
                  {msg.createdAt
                    ? formatDistanceToNow(new Date(msg.createdAt), { addSuffix: true })
                    : ""}
                </span>
                
                {isSender && (
                  <div className="message-status">
                    {msg.status === 'sent' && <CheckOutlined className="text-xs ml-1" />}
                    {msg.status === 'delivered' && (
                      <>
                        <CheckOutlined className="text-xs ml-1" />
                        <CheckOutlined className="text-xs" style={{ marginLeft: -5 }} />
                      </>
                    )}
                    {msg.status === 'listened' && <EyeOutlined className="text-xs ml-1" />}
                  </div>
                )}
              </div>
            </Card>

            {!isEditing && (
              <div className={`absolute ${isSender ? '-left-10' : '-right-10'} top-0 opacity-0 group-hover:opacity-100 transition-opacity`}>
                <Space>
                  {isSender && (
                    <>
                      {/* Show edit icon only if no voice attachment and within 30 minutes */}
                      {!(msg.attachments && msg.attachments.some(file => file.type && file.type.includes('audio')))
                        && (Date.now() - new Date(msg.createdAt).getTime() <= 30 * 60 * 1000)
                        && (
                          <Tooltip title="Edit">
                            <Button
                              size="small"
                              icon={<EditOutlined />}
                              onClick={() => setEditingMessage(msg)}
                            />
                          </Tooltip>
                        )}
                      <Popconfirm
                        title="Delete this message?"
                        onConfirm={() => onDelete(msg._id)}
                      >
                        <Button size="small" icon={<DeleteOutlined />} danger />
                      </Popconfirm>
                    </>
                  )}
                  <Popover 
                    content={<ReactionPicker onSelect={(emoji) => handleReact(msg._id, emoji)} />}
                    trigger="click"
                  >
                    <Button size="small" icon={<SmileOutlined />} />
                  </Popover>
                </Space>
              </div>
            )}
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="flex flex-col h-full border rounded-lg overflow-hidden bg-white">
      {/* Messages Area */}
      <div 
        ref={containerRef}
        className="flex-1 overflow-y-auto p-4"
        onScroll={handleScroll}
      >
        {loading && hasMore && (
          <div className="p-4">
            <Skeleton active paragraph={{ rows: 1 }} />
          </div>
        )}

        {Object.entries(groupedMessages).length > 0 ? (
          Object.entries(groupedMessages).map(([date, dateMessages]) => (
            <div key={date} className="mb-6">
              <Divider className="text-xs text-gray-400">{date}</Divider>
              <List
                dataSource={dateMessages}
                renderItem={renderMessage}
                locale={{ emptyText: '' }}
              />
            </div>
          ))
        ) : (
          <Empty
            description={
              <Text type="secondary">
                {loading ? 'Loading messages...' : 'No messages yet'}
              </Text>
            }
            className="pt-16"
          />
        )}

        {isScrolled && (
          <FloatButton
            icon={<ArrowDownOutlined />}
            onClick={() => scrollToBottom()}
            className="right-4 bottom-4 shadow-lg"
            tooltip="Scroll to bottom"
          />
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Input Area */}
      <div className="border-t p-3 bg-gray-50">
        {attachments.length > 0 && (
          <div className="flex flex-wrap gap-2 mb-2">
            {attachments.map((file) => (
              <Badge
                key={file.uid}
                count={
                  <Button
                    type="text"
                    size="small"
                    icon={<CloseOutlined className="text-xs" />}
                    onClick={() => removeAttachment(file)}
                    className="p-0"
                  />
                }
                className="cursor-pointer"
              >
                <Tag className="flex items-center">
                  <FilePreview file={file} />
                </Tag>
              </Badge>
            ))}
          </div>
        )}

        {showEmojiPicker && (
          <div className="absolute bottom-16 left-2 z-10">
            <EmojiPicker
              onEmojiClick={(emoji) => {
                setInputText(prev => prev + emoji.emoji);
                setShowEmojiPicker(false);
              }}
              width={300}
              height={350}
            />
          </div>
        )}

        {showVoiceRecorder && (
          <div className="absolute bottom-16 left-0 right-0 z-10 p-2 bg-white shadow-lg rounded-lg border">
            <VoiceRecorder 
              onComplete={(audioFile) => {
                handleAttachment(audioFile);
                setShowVoiceRecorder(false);
              }}
              onCancel={() => setShowVoiceRecorder(false)}
            />
          </div>
        )}

        <Space.Compact className="w-full" size="large">
          <Tooltip title="Voice message">
            <Button 
              icon={<AudioOutlined />}
              onClick={() => setShowVoiceRecorder(!showVoiceRecorder)}
              type={showVoiceRecorder ? "primary" : "text"}
            />
          </Tooltip>

          <Tooltip title="Emoji">
            <Button
              icon={<SmileOutlined />}
              onClick={() => setShowEmojiPicker(!showEmojiPicker)}
              type={showEmojiPicker ? "primary" : "text"}
            />
          </Tooltip>

          <Upload 
            beforeUpload={handleAttachment}
            showUploadList={false}
            multiple
            accept="*"
          >
            <Tooltip title="Attach files">
              <Button icon={<PaperClipOutlined />} type="text" />
            </Tooltip>
          </Upload>

          <TextArea
            ref={inputRef}
            placeholder="Type a message..."
            autoSize={{ minRows: 1, maxRows: 4 }}
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            onKeyPress={(e) => {
              if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault();
                handleSend();
              }
            }}
            className="flex-1 border-0 focus:shadow-none"
            style={{ resize: 'none' }}
          />

          <Tooltip title="Send (Enter)">
            <Button
              type="primary"
              icon={<SendOutlined />}
              onClick={handleSend}
              disabled={!inputText.trim() && attachments.length === 0}
              className="h-full"
            />
          </Tooltip>
        </Space.Compact>
      </div>
    </div>
  );
};

export default UltimateChat;