import React, { useState } from 'react';
import { 
  MoreVert, 
  Search, 
  AttachFile, 
  InsertEmoticon, 
  Mic, 
  Send,
  ArrowBack,
  VideoCall,
  Call,
  Info,
  Group,
  PersonAdd,
  Mood
} from '@mui/icons-material';

const WhatsAppClone = () => {
  const [selectedChat, setSelectedChat] = useState(null);
  const [message, setMessage] = useState('');
  const [chats, setChats] = useState([
    {
      id: 1,
      name: 'John Doe',
      avatar: 'https://randomuser.me/api/portraits/men/1.jpg',
      lastMessage: 'Hey, how are you doing?',
      time: '10:30 AM',
      unread: 2,
      messages: [
        { id: 1, text: 'Hey there!', sender: 'them', time: '10:15 AM' },
        { id: 2, text: 'How are you?', sender: 'them', time: '10:16 AM' },
        { id: 3, text: "I'm good, thanks! How about you?", sender: 'me', time: '10:20 AM' },
        { id: 4, text: 'Doing great! Just finished my project.', sender: 'them', time: '10:25 AM' },
        { id: 5, text: 'That sounds awesome!', sender: 'me', time: '10:30 AM' },
      ]
    },
    {
      id: 2,
      name: 'Jane Smith',
      avatar: 'https://randomuser.me/api/portraits/women/2.jpg',
      lastMessage: 'Are we still meeting tomorrow?',
      time: '9:45 AM',
      unread: 0,
      messages: [
        { id: 1, text: 'Hi Jane!', sender: 'me', time: '9:30 AM' },
        { id: 2, text: 'Are we still meeting tomorrow?', sender: 'them', time: '9:45 AM' },
      ]
    },
    {
      id: 3,
      name: 'Work Group',
      avatar: 'https://randomuser.me/api/portraits/lego/3.jpg',
      lastMessage: 'Alice: The meeting is scheduled for 3 PM',
      time: 'Yesterday',
      unread: 5,
      messages: [
        { id: 1, text: 'Bob: Has everyone seen the new project requirements?', sender: 'them', time: 'Yesterday' },
        { id: 2, text: 'Alice: Yes, I reviewed them yesterday', sender: 'them', time: 'Yesterday' },
        { id: 3, text: 'Charlie: I need to take a look still', sender: 'them', time: 'Yesterday' },
        { id: 4, text: 'Alice: The meeting is scheduled for 3 PM', sender: 'them', time: 'Yesterday' },
      ]
    },
    {
      id: 4,
      name: 'Mom',
      avatar: 'https://randomuser.me/api/portraits/women/4.jpg',
      lastMessage: 'Call me when you get free',
      time: 'Yesterday',
      unread: 0,
      messages: [
        { id: 1, text: 'Hi dear, how are you?', sender: 'them', time: 'Yesterday' },
        { id: 2, text: "I'm good mom, just busy with work", sender: 'me', time: 'Yesterday' },
        { id: 3, text: 'Call me when you get free', sender: 'them', time: 'Yesterday' },
      ]
    },
    {
      id: 5,
      name: 'David Wilson',
      avatar: 'https://randomuser.me/api/portraits/men/5.jpg',
      lastMessage: 'Thanks for the help!',
      time: 'Wednesday',
      unread: 0,
      messages: [
        { id: 1, text: 'Hey, can you help me with the project?', sender: 'them', time: 'Wednesday' },
        { id: 2, text: 'Sure, what do you need?', sender: 'me', time: 'Wednesday' },
        { id: 3, text: 'Thanks for the help!', sender: 'them', time: 'Wednesday' },
      ]
    }
  ]);

  const handleSendMessage = () => {
    if (message.trim() === '') return;
    
    const updatedChats = chats.map(chat => {
      if (chat.id === selectedChat.id) {
        return {
          ...chat,
          messages: [
            ...chat.messages,
            {
              id: chat.messages.length + 1,
              text: message,
              sender: 'me',
              time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
            }
          ],
          lastMessage: message,
          time: 'Just now'
        };
      }
      return chat;
    });
    
    setChats(updatedChats);
    setMessage('');
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleSendMessage();
    }
  };

  return (
    <div className="flex h-screen bg-gray-100">
      {/* Sidebar */}
      <div className={`w-1/3 bg-white border-r border-gray-300 flex flex-col ${selectedChat ? 'hidden md:flex' : 'flex'}`}>
        {/* Sidebar Header */}
        <div className="flex justify-between items-center p-4 bg-gray-200">
          <div className="flex items-center">
            <div className="w-10 h-10 rounded-full bg-green-500 flex items-center justify-center text-white">
              <Mood />
            </div>
            <span className="ml-2 font-semibold">WhatsApp</span>
          </div>
          <div className="flex space-x-4">
            <Group className="text-gray-600 cursor-pointer" />
            <MoreVert className="text-gray-600 cursor-pointer" />
          </div>
        </div>

        {/* Search Bar */}
        <div className="p-2 bg-gray-100">
          <div className="flex items-center bg-white rounded-lg px-3 py-2">
            <Search className="text-gray-500 mr-2" />
            <input
              type="text"
              placeholder="Search or start new chat"
              className="w-full outline-none bg-transparent"
            />
          </div>
        </div>

        {/* Chat List */}
        <div className="flex-1 overflow-y-auto">
          {chats.map(chat => (
            <div
              key={chat.id}
              className={`flex items-center p-3 border-b border-gray-200 cursor-pointer hover:bg-gray-100 ${selectedChat?.id === chat.id ? 'bg-gray-100' : ''}`}
              onClick={() => setSelectedChat(chat)}
            >
              <div className="relative">
                <img
                  src={chat.avatar}
                  alt={chat.name}
                  className="w-12 h-12 rounded-full object-cover"
                />
                {chat.unread > 0 && (
                  <div className="absolute -top-1 -right-1 bg-green-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                    {chat.unread}
                  </div>
                )}
              </div>
              <div className="ml-3 flex-1">
                <div className="flex justify-between items-center">
                  <h3 className="font-medium text-gray-900">{chat.name}</h3>
                  <span className="text-xs text-gray-500">{chat.time}</span>
                </div>
                <p className="text-sm text-gray-600 truncate">{chat.lastMessage}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Chat Container */}
      <div className={`flex-1 flex flex-col ${selectedChat ? 'flex' : 'hidden md:flex'}`}>
        {selectedChat ? (
          <>
            {/* Chat Header */}
            <div className="flex justify-between items-center p-3 bg-gray-200 border-b border-gray-300">
              <div className="flex items-center">
                <ArrowBack 
                  className="text-gray-600 cursor-pointer md:hidden mr-2" 
                  onClick={() => setSelectedChat(null)} 
                />
                <img
                  src={selectedChat.avatar}
                  alt={selectedChat.name}
                  className="w-10 h-10 rounded-full object-cover"
                />
                <div className="ml-3">
                  <h3 className="font-medium text-gray-900">{selectedChat.name}</h3>
                  <p className="text-xs text-gray-600">Online</p>
                </div>
              </div>
              <div className="flex space-x-4">
                <VideoCall className="text-gray-600 cursor-pointer" />
                <Call className="text-gray-600 cursor-pointer" />
                <Info className="text-gray-600 cursor-pointer" />
              </div>
            </div>

            {/* Messages Area */}
            <div className="flex-1 overflow-y-auto p-4 bg-gray-50">
              <div className="space-y-4">
                {selectedChat.messages.map(message => (
                  <div
                    key={message.id}
                    className={`flex ${message.sender === 'me' ? 'justify-end' : 'justify-start'}`}
                  >
                    <div
                      className={`max-w-xs lg:max-w-md rounded-lg px-4 py-2 ${
                        message.sender === 'me'
                          ? 'bg-green-100 text-gray-900'
                          : 'bg-white text-gray-900 shadow-sm'
                      }`}
                    >
                      <p>{message.text}</p>
                      <span className="text-xs text-gray-500 block text-right mt-1">
                        {message.time}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Message Input */}
            <div className="bg-gray-200 p-3 flex items-center">
              <div className="flex items-center space-x-2 mr-3">
                <InsertEmoticon className="text-gray-600 cursor-pointer" />
                <AttachFile className="text-gray-600 cursor-pointer" />
              </div>
              <input
                type="text"
                placeholder="Type a message"
                className="flex-1 outline-none rounded-lg px-4 py-2"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                onKeyPress={handleKeyPress}
              />
              {message ? (
                <Send 
                  className="text-gray-600 cursor-pointer ml-3" 
                  onClick={handleSendMessage}
                />
              ) : (
                <Mic className="text-gray-600 cursor-pointer ml-3" />
              )}
            </div>
          </>
        ) : (
          <div className="flex-1 flex flex-col items-center justify-center bg-gray-50">
            <div className="text-center p-8">
              <div className="w-48 h-48 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <Mood className="text-green-500" style={{ fontSize: 96 }} />
              </div>
              <h2 className="text-3xl font-light text-gray-700 mb-2">WhatsApp Web</h2>
              <p className="text-gray-600 mb-6">
                Send and receive messages without keeping your phone online.
              </p>
              <p className="text-gray-500 text-sm">
                Use WhatsApp on up to 4 linked devices and 1 phone at the same time.
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default WhatsAppClone;