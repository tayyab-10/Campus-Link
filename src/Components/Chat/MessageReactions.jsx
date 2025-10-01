import React, { memo } from 'react';
import PropTypes from 'prop-types';
import { Tooltip, Popover, Button } from 'antd';
import { SmileOutlined } from '@ant-design/icons';

const ReactionPicker = memo(({ onSelect }) => (
  <div className="bg-white p-2 rounded-lg shadow-lg border flex space-x-2">
    {['👍', '❤️', '😂', '😮', '😢', '🙏'].map((emoji, index) => (
      <span
        key={`emoji-${index}`}
        className="text-lg cursor-pointer hover:scale-125 transition-transform duration-150"
        onClick={() => onSelect(emoji)}
        role="button"
        aria-label={`React with ${emoji}`}
      >
        {emoji}
      </span>
    ))}
  </div>
));

const MessageReactions = ({ reactions = [], onReact, messageId }) => {
  if (!reactions || reactions.length === 0) return null;

  return (
    <div className="flex items-center space-x-1 bg-[#f0f2f5] rounded-full px-2 py-0.5 mt-1">
      {reactions.map((reaction, index) => (
        <Tooltip
          key={`${messageId}-${reaction.emoji}-${index}`}
          title={reaction.users?.join(', ') || 'No users'}
        >
          <span
            className="text-sm cursor-pointer hover:scale-110 transition-transform duration-150"
            onClick={() => onReact(messageId, reaction.emoji)}
            role="button"
            aria-label={`Reaction ${reaction.emoji} with ${reaction.count} votes`}
          >
            {reaction.emoji} {reaction.count > 1 ? reaction.count : ''}
          </span>
        </Tooltip>
      ))}
      <Popover
        content={<ReactionPicker onSelect={(emoji) => onReact(messageId, emoji)} />}
        trigger="click"
        placement="top"
      >
        <Button
          size="small"
          icon={<SmileOutlined />}
          className="text-[#00a884] hover:text-[#008069] border-none"
          aria-label="Add reaction"
        />
      </Popover>
    </div>
  );
};

MessageReactions.propTypes = {
  reactions: PropTypes.arrayOf(
    PropTypes.shape({
      emoji: PropTypes.string.isRequired,
      count: PropTypes.number.isRequired,
      users: PropTypes.arrayOf(PropTypes.string)
    })
  ),
  onReact: PropTypes.func.isRequired,
  messageId: PropTypes.string.isRequired
};

ReactionPicker.propTypes = {
  onSelect: PropTypes.func.isRequired
};

export default MessageReactions;
export { ReactionPicker };