import MessageModel from "../Model/MessageModel";

export const saveMessage = async (message) => {
  const newMessage = await MessageModel.create(message);
  return newMessage;
};

export const getMessages = async (channelId) => {
  const messages = await MessageModel.find({ channelId }).populate({
    path: "userId",
    select: "name email avatar university",
  });
  return messages;
};

export const updateMessage = async (messageId, message) => {
  const updatedMessage = await MessageModel.findByIdAndUpdate(
    messageId,
    message,
    { new: true }
  );
  return updatedMessage;
};

export const deleteMessage = async (messageId) => {
  const message = await MessageModel.findById(messageId);
  if (!message) {
    return false;
  }
  await message.remove();
  return true;
};
