import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { getSocietyPosts, toggleLike, deletePost, addComment, deleteComment, sharePost, listenForPostUpdates } from "../../Actions/PostActions";
import { Card, Avatar, Button, Input, Divider, Tooltip, Popconfirm, message, Space, Image, Modal, Dropdown, Menu } from "antd";
import { 
  HeartOutlined, 
  HeartFilled, 
  DeleteOutlined, 
  ShareAltOutlined, 
  CommentOutlined, 
  MoreOutlined,
  FileTextOutlined,
  SendOutlined,
  LinkedinOutlined,
  FacebookOutlined,
  WhatsAppOutlined,
  CloseOutlined,
  EllipsisOutlined
} from "@ant-design/icons";
import moment from "moment";
import { getSelectedSociety } from "../../Utils/societyStorage";

const { TextArea } = Input;

const PostFeed = ({ societyId }) => {
  const dispatch = useDispatch();
  const { posts, loading, error } = useSelector((state) => state.Post || {});
  const { user } = useSelector((state) => state.User);
  const [commentTexts, setCommentTexts] = useState({});
  const [modalVisible, setModalVisible] = useState(false);
  const [modalComments, setModalComments] = useState([]);
  const [modalPost, setModalPost] = useState(null);
  const [modalCommentText, setModalCommentText] = useState("");

    const { societies } = useSelector((state) => state.GetSocieties || {});
    const SocietyId = getSelectedSociety();
    const userSociety = societies?.find(soc => soc.societyId?._id === SocietyId);
    const userSocietyRole = userSociety?.role?.toLowerCase();

  useEffect(() => {
    dispatch(getSocietyPosts(societyId));
    listenForPostUpdates(dispatch);
  }, [dispatch, societyId]);

  const handleLike = (postId) => {
    dispatch(toggleLike(postId));
  };

  const handleDelete = (postId) => {
    dispatch(deletePost(postId));
  };

  const handleSocialShare = (platform, post) => {
    const url = window.location.origin + "/post/" + post._id;
    // Copy link to clipboard first
    if (navigator.clipboard) {
      navigator.clipboard.writeText(url);
      message.success("Post link copied to clipboard!");
    }
    let shareUrl = "";
    const text = encodeURIComponent(post.content || "Check out this post on Campus Link!");
    switch (platform) {
      case "linkedin":
        shareUrl = `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`;
        break;
      case "facebook":
        shareUrl = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`;
        break;
      case "whatsapp":
        shareUrl = `https://wa.me/?text=${text}%20${encodeURIComponent(url)}`;
        break;
      default:
        return;
    }
    window.open(shareUrl, "_blank");
  };

  const shareMenu = (post) => (
    <Menu>
      <Menu.Item key="linkedin" icon={<LinkedinOutlined style={{ color: '#0A66C2' }} />} onClick={() => handleSocialShare("linkedin", post)}>
        LinkedIn
      </Menu.Item>
      <Menu.Item key="facebook" icon={<FacebookOutlined style={{ color: '#1877F3' }} />} onClick={() => handleSocialShare("facebook", post)}>
        Facebook
      </Menu.Item>
      <Menu.Item key="whatsapp" icon={<WhatsAppOutlined style={{ color: '#25D366' }} />} onClick={() => handleSocialShare("whatsapp", post)}>
        WhatsApp
      </Menu.Item>
      <Menu.Divider />
      <Menu.Item key="copy" icon={<ShareAltOutlined />} onClick={() => {
        const url = window.location.origin + "/post/" + post._id;
        if (navigator.clipboard) {
          navigator.clipboard.writeText(url);
          message.success("Post link copied to clipboard!");
        }
      }}>
        Copy Link
      </Menu.Item>
    </Menu>
  );

  const handleAddComment = (postId, text = "") => {
    const commentText = text || commentTexts[postId] || "";
    if (!commentText.trim()) return;
    dispatch(addComment(postId, commentText));
    setCommentTexts(prev => ({ ...prev, [postId]: "" }));
    setModalCommentText("");
  };

  const handleDeleteComment = (postId, commentId) => {
    dispatch(deleteComment(postId, commentId)).then(() => {
      // Refresh comments in modal if open
      if (modalVisible && modalPost && modalPost._id === postId) {
        const updatedComments = modalComments.filter(comment => comment._id !== commentId);
        setModalComments(updatedComments);
        
        // Update the post in the main list
        const updatedPosts = posts.map(post => {
          if (post._id === postId) {
            return {
              ...post,
              comments: post.comments.filter(comment => comment._id !== commentId)
            };
          }
          return post;
        });
        // You might need to dispatch an action to update the store here
      }
    });
  };

  const updateCommentText = (postId, text) => {
    setCommentTexts(prev => ({ ...prev, [postId]: text }));
  };

  const openCommentsModal = (comments, post) => {
    setModalComments(comments);
    setModalPost(post);
    setModalVisible(true);
    setModalCommentText("");
  };

  const closeCommentsModal = () => {
    setModalVisible(false);
    setModalComments([]);
    setModalPost(null);
    setModalCommentText("");
  };

  if (loading) return <div className="text-center py-8"><span className="text-gray-500">Loading posts...</span></div>;
  if (error) return <div className="text-center text-red-500 py-8">{error}</div>;

  return (
    <>
      <div className="space-y-4">
        {posts && posts.length > 0 ? (
          posts.map((post) => (
            <Card 
              key={post._id} 
              className="shadow-sm border-0 rounded-xl overflow-hidden"
              bodyStyle={{ padding: '16px' }}
            >
              {/* Post Header */}
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-3">
                  <Avatar 
                    size={40} 
                    src={post.userId?.avatar?.url} 
                    className="border-2 border-white shadow"
                  />
                  <div>
                    <div className="font-semibold text-gray-800">{post.userId?.name}</div>
                    <div className="text-xs text-gray-500">
                      {moment(post.dateOfCreation).fromNow()}
                    </div>
                  </div>
                </div>

                {(post.userId?._id === user?._id || userSocietyRole === "admin" || userSocietyRole === "president") && (
                  <Popconfirm 
                    title="Delete this post?" 
                    onConfirm={() => handleDelete(post._id)}
                    okText="Yes" 
                    cancelText="No"
                    okButtonProps={{ danger: true }}
                  >
                    <Button 
                      type="text" 
                      icon={<DeleteOutlined />} 
                      danger 
                      size="small"
                      className="opacity-60 hover:opacity-100"
                    />
                  </Popconfirm>
                )}
              </div>

              {/* Post Content */}
              {post.content && (
                <div className="mb-3 text-gray-800 whitespace-pre-line">{post.content}</div>
              )}

              {/* Media Attachments */}
              <div className="mb-3">
                {post.pictures && post.pictures.length > 0 && (
                  <Image.PreviewGroup>
                    <div className={`grid gap-2 ${post.pictures.length > 1 ? 'grid-cols-2' : ''}`}>
                      {post.pictures.map((pic) => (
                        <Image
                          key={pic.public_id}
                          src={pic.url}
                          alt="post media"
                          className="rounded-lg object-cover w-full"
                          height={200}
                        />
                      ))}
                    </div>
                  </Image.PreviewGroup>
                )}

                {post.threads && post.threads.length > 0 && (
                  <div className="space-y-2 mt-2">
                    {post.threads.map((thread) => (
                      <div key={thread.public_id} className="flex items-center gap-2 p-2 bg-gray-50 rounded-lg">
                        <FileTextOutlined className="text-blue-500" />
                        <span className="text-sm text-gray-700 truncate flex-1">
                          {thread.originalname || "Download file"}
                        </span>
                        <Button 
                          type="link" 
                          size="small" 
                          href={thread.url} 
                          target="_blank"
                          className="text-xs"
                        >
                          Download
                        </Button>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Post Stats */}
              <div className="flex items-center justify-between text-xs text-gray-500 mb-2">
                <span>
                  {post.likes.length} likes
                  {post.likes.length > 0 && (
                    <span className="ml-2 flex -space-x-2">
                      {post.likes.slice(0, 3).map((like, idx) => (
                        <Tooltip key={like.user} title={like.userName}>
                          <Avatar
                            size={20}
                            src={like.userAvatar?.url}
                            style={{ border: '1px solid #fff' }}
                          />
                        </Tooltip>
                      ))}
                      {post.likes.length > 3 && (
                        <span className="ml-1 text-xs text-gray-400">+{post.likes.length - 3}</span>
                      )}
                    </span>
                  )}
                </span>
                <span>{post.comments?.length || 0} comments</span>
                <span>{post.shares.length} shares</span>
              </div>

              <Divider className="my-3" />

              {/* Post Actions */}
              <div className="flex gap-1 mb-3">
                <Button
                  type="text"
                  icon={post.likes.some(like => like.user === user?._id) ? 
                    <HeartFilled style={{ color: "#ff4d4f" }} /> : 
                    <HeartOutlined />}
                  onClick={() => handleLike(post._id)}
                  className="flex-1 flex items-center justify-center gap-1 hover:bg-red-50"
                >
                  Like
                </Button>
                <Button
                  type="text"
                  icon={<CommentOutlined />}
                  onClick={() => openCommentsModal(post.comments, post)}
                  className="flex-1 flex items-center justify-center gap-1 hover:bg-blue-50"
                >
                  Comment
                </Button>
                <Dropdown overlay={shareMenu(post)} trigger={["click"]} placement="bottomRight">
                  <Button
                    type="text"
                    icon={<ShareAltOutlined />}
                    className="flex-1 flex items-center justify-center gap-1 hover:bg-green-50"
                  >
                    Share
                  </Button>
                </Dropdown>
              </div>

              <Divider className="my-2" />

              {/* Comments Section - Mobile Optimized */}
              <div className="space-y-3">
                {post.comments && post.comments.length > 0 && (
                  <div className="space-y-2">
                    {post.comments.slice(0, 3).map((comment) => (
                      <div key={comment._id} className="flex items-start gap-2">
                        <Avatar size={28} src={comment.userAvatar?.url} />
                        <div className="flex-1 bg-gray-50 rounded-lg p-2">
                          <div className="flex items-center gap-2 mb-1">
                            <span className="text-sm font-medium">{comment.userName}</span>
                            <span className="text-xs text-gray-500">
                              {moment(comment.createdAt).fromNow()}
                            </span>
                          </div>
                          <p className="text-sm text-gray-700">{comment.text}</p>
                        </div>
                        {(comment.user === user?._id || userSocietyRole ==="admin" || userSocietyRole === "president") && (
                          <Button 
                            type="text" 
                            size="small" 
                            danger 
                            icon={<DeleteOutlined />}
                            onClick={() => handleDeleteComment(post._id, comment._id)}
                            className="opacity-60 hover:opacity-100"
                          />
                        )}
                      </div>
                    ))}
                    {post.comments.length > 3 && (
                      <Button 
                        type="link" 
                        size="small" 
                        className="text-xs p-0 text-blue-500" 
                        onClick={() => openCommentsModal(post.comments, post)}
                      >
                        View {post.comments.length - 3} more comments
                      </Button>
                    )}
                  </div>
                )}

                {/* Add Comment - Mobile Optimized */}
                <div className="flex gap-2">
                  <Avatar size={32} src={user?.avatar?.url} />
                  <div className="flex-1 flex gap-2">
                    <Input
                      placeholder="Write a comment..."
                      value={commentTexts[post._id] || ""}
                      onChange={(e) => updateCommentText(post._id, e.target.value)}
                      onPressEnter={() => handleAddComment(post._id)}
                      className="rounded-full"
                      size="small"
                    />
                    <Button 
                      type="primary" 
                      icon={<SendOutlined />} 
                      onClick={() => handleAddComment(post._id)}
                      disabled={!commentTexts[post._id]?.trim()}
                      size="small"
                    />
                  </div>
                </div>
              </div>
            </Card>
          ))
        ) : (
          <div className="text-center py-8">
            <div className="text-gray-400 mb-2">No posts yet</div>
            <div className="text-sm text-gray-500">Be the first to share something with your society!</div>
          </div>
        )}
      </div>

      {/* Instagram-style Comments Modal */}
      <Modal
        open={modalVisible}
        onCancel={closeCommentsModal}
        footer={null}
        closable={false}
        width={500}
        bodyStyle={{ padding: 0 }}
        centered
        className="instagram-modal"
        style={{ maxWidth: '90vw' }}
      >
        {modalPost && (
          <div className="bg-white rounded-lg overflow-hidden">
            {/* Modal Header */}
            <div className="flex items-center justify-between p-4 border-b">
              <div className="flex items-center gap-3">
                <Avatar size={40} src={modalPost.userId?.avatar?.url} />
                <div>
                  <div className="font-semibold text-gray-800">{modalPost.userId?.name}</div>
                  <div className="text-xs text-gray-500">
                    {moment(modalPost.dateOfCreation).fromNow()}
                  </div>
                </div>
              </div>
              <Button
                type="text"
                icon={<CloseOutlined />}
                onClick={closeCommentsModal}
                className="text-gray-500 hover:text-gray-700"
              />
            </div>

            {/* Modal Content */}
            <div className="max-h-96 overflow-y-auto p-4 space-y-4">
              {modalComments.length === 0 ? (
                <div className="text-center text-gray-400 py-8">
                  No comments yet. Be the first to comment!
                </div>
              ) : (
                modalComments.map((comment) => (
                  <div key={comment._id} className="flex items-start gap-3 group">
                    <Avatar size={36} src={comment.userAvatar?.url} />
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="font-medium text-sm text-gray-800">{comment.userName}</span>
                        <span className="text-xs text-gray-500">
                          {moment(comment.createdAt).fromNow()}
                        </span>
                      </div>
                      <p className="text-sm text-gray-700 break-words">{comment.text}</p>
                    </div>
                    {(comment.user === user?._id || userSocietyRole === "admin" || userSocietyRole === "president") && (
                      <Button
                        type="text"
                        size="small"
                        danger
                        icon={<DeleteOutlined />}
                        onClick={() => handleDeleteComment(modalPost._id, comment._id)}
                        className="opacity-0 group-hover:opacity-100 transition-opacity"
                      />
                    )}
                  </div>
                ))
              )}
            </div>

            {/* Modal Footer - Add Comment */}
            <div className="p-4 border-t">
              <div className="flex gap-2">
                <Avatar size={32} src={user?.avatar?.url} />
                <div className="flex-1 flex gap-2">
                  <Input
                    placeholder="Add a comment..."
                    value={modalCommentText}
                    onChange={(e) => setModalCommentText(e.target.value)}
                    onPressEnter={() => handleAddComment(modalPost._id, modalCommentText)}
                    className="rounded-full"
                    size="small"
                  />
                  <Button 
                    type="primary" 
                    icon={<SendOutlined />} 
                    onClick={() => handleAddComment(modalPost._id, modalCommentText)}
                    disabled={!modalCommentText.trim()}
                    size="small"
                  />
                </div>
              </div>
            </div>
          </div>
        )}
      </Modal>

      {/* Mobile-specific styles */}
      <style jsx>{`
        @media (max-width: 768px) {
          .instagram-modal {
            width: 95vw !important;
            margin: 0 auto;
          }
          
          .instagram-modal :global(.ant-modal-content) {
            border-radius: 12px;
          }
          
          .instagram-modal :global(.ant-modal-body) {
            padding: 0;
          }
        }
      `}</style>
    </>
  );
};

export default PostFeed;