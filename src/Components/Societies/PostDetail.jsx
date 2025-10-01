import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useParams } from "react-router-dom";
import { Card, Avatar, Button, Divider, Image, Tooltip, Spin, Tag } from "antd";
import { HeartOutlined, MessageOutlined, ShareAltOutlined, EyeOutlined } from "@ant-design/icons";
import moment from "moment";
import { getSinglePost } from "../../Actions/PostActions";

const PostDetail = () => {
  const { postId } = useParams();
  const dispatch = useDispatch();
  const { singlePost, loading, error } = useSelector((state) => state.Post || {});
  const { user } = useSelector((state) => state.User);

  useEffect(() => {
    if (postId) {
      dispatch(getSinglePost(postId));
    }
  }, [dispatch, postId]);

  if (loading) return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-50 to-blue-50">
      <div className="text-center">
        <Spin size="large" className="mb-4" />
        <div className="text-gray-600 font-medium">Loading post...</div>
      </div>
    </div>
  );
  
  if (error) return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-50 to-blue-50">
      <div className="text-center text-red-500 bg-white p-8 rounded-2xl shadow-lg border">
        <div className="text-lg font-semibold mb-2">Oops!</div>
        <div>{error}</div>
      </div>
    </div>
  );
  
  if (!singlePost) return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-50 to-blue-50">
      <div className="text-center bg-white p-8 rounded-2xl shadow-lg border">
        <div className="text-lg font-semibold text-gray-600">Post not found</div>
        <div className="text-gray-500 mt-2">The post you're looking for doesn't exist.</div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50 py-8 px-4">
      <div className="max-w-2xl mx-auto">
        {/* Main Post Card */}
        <Card 
          className="shadow-xl border-0 rounded-3xl overflow-hidden transition-all duration-300 hover:shadow-2xl"
          bodyStyle={{ padding: 0 }}
        >
          {/* Elegant Header with Gradient */}
          <div className="bg-gradient-to-r from-blue-600 to-purple-600 p-6 text-white">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-4">
                <Avatar 
                  size={50} 
                  src={singlePost.userId?.avatar?.url} 
                  className="border-3 border-white shadow-lg"
                />
                <div>
                  <div className="font-bold text-lg">{singlePost.userId?.name}</div>
                  <div className="text-blue-100 text-sm flex items-center gap-2">
                    <span>{moment(singlePost.dateOfCreation).fromNow()}</span>
                    <span>•</span>
                    <span>Shared Post</span>
                  </div>
                </div>
              </div>
              <Tag color="white" className="text-blue-600 font-semibold border-0">
                <EyeOutlined className="mr-1" /> Public
              </Tag>
            </div>
          </div>

          {/* Content Section */}
          <div className="p-6 bg-white">
            {/* Post Content */}
            {singlePost.content && (
              <div className="mb-6 text-gray-800 text-lg leading-relaxed whitespace-pre-line bg-gray-50 p-4 rounded-2xl border-l-4 border-blue-500">
                {singlePost.content}
              </div>
            )}

            {/* Media Attachments */}
            {singlePost.pictures && singlePost.pictures.length > 0 && (
              <div className="mb-6">
                <Image.PreviewGroup>
                  <div className={`grid gap-3 ${singlePost.pictures.length > 1 ? 'grid-cols-2' : ''}`}>
                    {singlePost.pictures.map((pic, index) => (
                      <div key={pic.public_id} className="relative group">
                        <Image
                          src={pic.url}
                          alt="post media"
                          className="rounded-2xl object-cover w-full transition-transform duration-300 group-hover:scale-105"
                          height={singlePost.pictures.length === 1 ? 400 : 200}
                          placeholder={
                            <div className="bg-gradient-to-br from-gray-200 to-gray-300 rounded-2xl flex items-center justify-center h-full">
                              <Spin />
                            </div>
                          }
                        />
                        <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-10 transition-all duration-300 rounded-2xl" />
                      </div>
                    ))}
                  </div>
                </Image.PreviewGroup>
              </div>
            )}

            {/* Elegant Stats Bar */}
            <div className="flex items-center justify-between px-4 py-3 bg-gradient-to-r from-gray-50 to-blue-50 rounded-2xl border">
              <Tooltip title="Likes">
                <div className="flex items-center gap-2 text-gray-700">
                  <HeartOutlined className="text-red-500 text-lg" />
                  <span className="font-semibold">{singlePost.likes?.length || 0}</span>
                </div>
              </Tooltip>
              
              <Tooltip title="Comments">
                <div className="flex items-center gap-2 text-gray-700">
                  <MessageOutlined className="text-blue-500 text-lg" />
                  <span className="font-semibold">{singlePost.comments?.length || 0}</span>
                </div>
              </Tooltip>
              
              <Tooltip title="Shares">
                <div className="flex items-center gap-2 text-gray-700">
                  <ShareAltOutlined className="text-green-500 text-lg" />
                  <span className="font-semibold">{singlePost.shares?.length || 0}</span>
                </div>
              </Tooltip>
            </div>
          </div>

          {/* Comments Section with Elegant Design */}
          <div className="bg-gray-50 p-6 border-t">
            <div className="flex items-center gap-2 mb-4">
              <MessageOutlined className="text-gray-600" />
              <h3 className="text-lg font-semibold text-gray-800">Comments</h3>
              <span className="bg-blue-100 text-blue-600 px-2 py-1 rounded-full text-sm font-medium">
                {singlePost.comments?.length || 0}
              </span>
            </div>

            {singlePost.comments && singlePost.comments.length > 0 ? (
              <div className="space-y-4">
                {singlePost.comments.map((comment) => (
                  <div 
                    key={comment._id} 
                    className="flex items-start gap-3 bg-white p-4 rounded-2xl shadow-sm border transition-all duration-200 hover:shadow-md"
                  >
                    <Avatar 
                      size={40} 
                      src={comment.userAvatar?.url} 
                      className="border-2 border-gray-200 shadow-sm"
                    />
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1 flex-wrap">
                        <span className="font-semibold text-gray-800">{comment.userName}</span>
                        <span className="text-xs text-gray-500">•</span>
                        <span className="text-xs text-gray-500">{moment(comment.createdAt).fromNow()}</span>
                      </div>
                      <p className="text-gray-700 leading-relaxed">{comment.text}</p>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-8 bg-white rounded-2xl border-2 border-dashed border-gray-300">
                <MessageOutlined className="text-4xl text-gray-400 mb-3" />
                <div className="text-gray-500 font-medium">No comments yet</div>
                <div className="text-gray-400 text-sm mt-1">Be the first to share your thoughts</div>
              </div>
            )}
          </div>
        </Card>

        {/* Share Context Note */}
        <div className="text-center mt-6">
          <div className="inline-flex items-center gap-2 bg-white px-4 py-2 rounded-full shadow-sm border text-sm text-gray-600">
            <ShareAltOutlined />
            <span>This post was shared via CampusLink</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PostDetail;