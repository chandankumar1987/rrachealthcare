import React, { useState } from 'react';
import { 
  Mail, 
  Search, 
  Filter, 
  Edit, 
  Star, 
  Archive, 
  Trash2, 
  Folder, 
  Tag, 
  Settings, 
  Menu, 
  X,
  ChevronLeft,
  ChevronRight,
  Paperclip,
  Reply,
  ReplyAll,
  Forward,
  MoreVertical,
  Bell,
  HelpCircle,
  User,
  Inbox,
  Send,
  AlertCircle,
  FileText,
  Calendar,
  Info
} from 'lucide-react';

const EmailApp = () => {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [selectedEmail, setSelectedEmail] = useState(null);
  const [activeCategory, setActiveCategory] = useState('primary');
  const [composeOpen, setComposeOpen] = useState(false);
  const [emailData, setEmailData] = useState({ to: '', subject: '', body: '' });

  // Mock email data organized by tabs
  const emailTabs = {
    primary: [
      {
        id: 1,
        sender: 'John Doe',
        email: 'john.doe@company.com',
        subject: 'Project Update - Q3 Results',
        preview: 'Hi team, please find attached the Q3 results for our ongoing project...',
        time: '9:42 AM',
        date: 'Oct 12',
        read: false,
        starred: true,
        labels: ['Work', 'Important']
      },
      {
        id: 2,
        sender: 'Amazon',
        email: 'no-reply@amazon.com',
        subject: 'Your order has been shipped!',
        preview: 'Your recent order (#A123B456) is on its way. Expected delivery: Friday...',
        time: 'Yesterday',
        date: 'Oct 11',
        read: true,
        starred: false,
        labels: ['Shopping']
      }
    ],
    social: [
      {
        id: 3,
        sender: 'LinkedIn',
        email: 'linkedin@mail.linkedin.com',
        subject: 'You have 5 new connection requests',
        preview: 'Expand your professional network by responding to these connection requests...',
        time: 'Oct 10',
        date: 'Oct 10',
        read: true,
        starred: false,
        labels: ['Social']
      }
    ],
    promotions: [
      {
        id: 4,
        sender: 'Netflix',
        email: 'info@netflix.com',
        subject: 'New shows added to your list',
        preview: 'Based on your watching history, we\'ve added new shows you might enjoy...',
        time: 'Oct 8',
        date: 'Oct 8',
        read: true,
        starred: false,
        labels: ['Entertainment']
      }
    ],
    updates: [
      {
        id: 5,
        sender: 'GitHub',
        email: 'noreply@github.com',
        subject: 'Repository activity: 3 new commits',
        preview: 'There have been 3 new commits to the repository you are watching: react-project...',
        time: 'Oct 9',
        date: 'Oct 9',
        read: false,
        starred: false,
        labels: ['Development'],
        attachments: true
      }
    ]
  };

  const categories = [
    { name: 'inbox', label: 'Inbox', count: 5, icon: Inbox },
    { name: 'starred', label: 'Starred', count: 1, icon: Star },
    { name: 'sent', label: 'Sent', count: 0, icon: Send },
    { name: 'drafts', label: 'Drafts', count: 2, icon: FileText },
    { name: 'archive', label: 'Archive', count: 0, icon: Archive },
    { name: 'spam', label: 'Spam', count: 0, icon: AlertCircle },
    { name: 'trash', label: 'Trash', count: 0, icon: Trash2 }
  ];

  const labels = [
    { name: 'work', label: 'Work', color: 'bg-blue-500' },
    { name: 'personal', label: 'Personal', color: 'bg-green-500' },
    { name: 'shopping', label: 'Shopping', color: 'bg-yellow-500' },
    { name: 'travel', label: 'Travel', color: 'bg-purple-500' }
  ];

  const tabs = [
    { id: 'primary', label: 'Primary', unread: 1 },
    { id: 'social', label: 'Social', unread: 1 },
    { id: 'promotions', label: 'Promotions', unread: 0 },
    { id: 'updates', label: 'Updates', unread: 1 }
  ];

  const handleEmailSelect = (email) => {
    setSelectedEmail(email);
  };

  const handleBackToList = () => {
    setSelectedEmail(null);
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setEmailData(prev => ({ ...prev, [name]: value }));
  };

  const handleSendEmail = (e) => {
    e.preventDefault();
    // Email sending logic would go here
    setComposeOpen(false);
    setEmailData({ to: '', subject: '', body: '' });
  };

  const formatText = (command) => {
    document.execCommand(command, false, null);
  };

  return (
    <div className="flex h-screen bg-gray-100">
      {/* Header Bar */}
      <header className="fixed top-0 left-0 right-0 bg-white shadow-sm z-40 h-14 flex items-center justify-between px-4">
        <div className="flex items-center">
          <button 
            className="p-2 mr-2 text-gray-600 rounded-full hover:bg-gray-200"
            onClick={() => setSidebarOpen(!sidebarOpen)}
          >
            <Menu size={20} />
          </button>
          <div className="flex items-center">
            <Mail size={24} className="text-blue-600 mr-2" />
            <span className="text-xl font-medium text-gray-800">Mail</span>
          </div>
        </div>
        
        <div className="flex-1 max-w-2xl mx-4">
          <div className="relative">
            <Search className="absolute left-3 top-2.5 h-5 w-5 text-gray-400" />
            <input
              type="text"
              placeholder="Search mail"
              className="w-full pl-10 pr-4 py-2 bg-gray-100 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white"
            />
          </div>
        </div>
        
        <div className="flex items-center space-x-2">
          <button className="p-2 text-gray-600 rounded-full hover:bg-gray-200">
            <HelpCircle size={20} />
          </button>
          <button className="p-2 text-gray-600 rounded-full hover:bg-gray-200">
            <Settings size={20} />
          </button>
          <button className="p-2 text-gray-600 rounded-full hover:bg-gray-200 relative">
            <Bell size={20} />
            <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
          </button>
          <button className="p-2 ml-2">
            <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center text-white font-medium">
              <User size={16} />
            </div>
          </button>
        </div>
      </header>

      {/* Sidebar */}
      <div className={`fixed top-14 bottom-0 bg-white transition-all duration-300 z-30 ${sidebarOpen ? 'w-64' : 'w-0 md:w-16'} overflow-hidden flex flex-col`}>
        {/* Compose Button */}
        <div className="p-4 border-b">
          <button 
            className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 px-4 rounded-full flex items-center justify-center space-x-2 shadow-md"
            onClick={() => setComposeOpen(true)}
          >
            <Edit size={18} />
            {sidebarOpen && <span>Compose</span>}
          </button>
        </div>

        {/* Categories */}
        <div className="flex-1 overflow-y-auto py-4">
          <div className="px-4 space-y-1">
            {categories.map((category) => {
              const Icon = category.icon;
              return (
                <button
                  key={category.name}
                  className={`w-full flex items-center px-4 py-3 rounded-r-full text-left transition-colors ${
                    activeCategory === category.name ? 'bg-blue-50 text-blue-700 font-medium' : 'text-gray-700 hover:bg-gray-100'
                  }`}
                  onClick={() => setActiveCategory(category.name)}
                >
                  <Icon size={18} />
                  {sidebarOpen && (
                    <>
                      <span className="ml-3 flex-1">{category.label}</span>
                      {category.count > 0 && (
                        <span className="text-xs font-medium text-gray-500">
                          {category.count}
                        </span>
                      )}
                    </>
                  )}
                </button>
              );
            })}
          </div>

          {/* Labels Section */}
          {sidebarOpen && (
            <div className="mt-8 px-4">
              <h3 className="px-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">Labels</h3>
              <div className="mt-2 space-y-1">
                {labels.map((label) => (
                  <button
                    key={label.name}
                    className="w-full flex items-center px-4 py-2 rounded-r-full text-gray-700 hover:bg-gray-100 text-left"
                  >
                    <span className={`w-3 h-3 ${label.color} rounded-full`}></span>
                    <span className="ml-3">{label.label}</span>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        {sidebarOpen && (
          <div className="p-4 border-t text-xs text-gray-500 text-center">
            <div className="flex items-center justify-center space-x-2">
              <span>Privacy • Terms</span>
            </div>
            <div className="mt-1">Last account activity: 0 minutes ago</div>
          </div>
        )}
      </div>

      {/* Main Content */}
      <div className={`flex-1 flex flex-col overflow-hidden mt-14 ${sidebarOpen ? 'ml-64' : 'ml-0 md:ml-16'}`}>
        {/* Tabs */}
        <div className="bg-white border-b px-4 flex">
          {tabs.map(tab => (
            <button
              key={tab.id}
              className={`px-4 py-3 border-b-2 font-medium text-sm flex items-center ${activeCategory === tab.id ? 'border-blue-600 text-blue-600' : 'border-transparent text-gray-600 hover:bg-gray-100'}`}
              onClick={() => setActiveCategory(tab.id)}
            >
              {tab.label}
              {tab.unread > 0 && (
                <span className="ml-2 bg-gray-300 text-gray-700 text-xs font-medium rounded-full px-1.5 py-0.5">
                  {tab.unread}
                </span>
              )}
            </button>
          ))}
        </div>

        {/* Action Bar */}
        <div className="bg-white border-b p-2 flex items-center justify-between">
          <div className="flex items-center space-x-1">
            <input type="checkbox" className="rounded text-blue-600 ml-2" />
            <button className="p-2 text-gray-600 hover:bg-gray-100 rounded">
              <Archive size={18} />
            </button>
            <button className="p-2 text-gray-600 hover:bg-gray-100 rounded">
              <AlertCircle size={18} />
            </button>
            <button className="p-2 text-gray-600 hover:bg-gray-100 rounded">
              <Trash2 size={18} />
            </button>
            <button className="p-2 text-gray-600 hover:bg-gray-100 rounded">
              <MoreVertical size={18} />
            </button>
          </div>
          <div className="text-xs text-gray-500">
            1-{emailTabs[activeCategory]?.length || 0} of {emailTabs[activeCategory]?.length || 0}
          </div>
        </div>

        {/* Email List and View */}
        <div className="flex-1 flex overflow-hidden bg-white">
          {/* Email List */}
          {!selectedEmail ? (
            <div className="flex-1 overflow-y-auto">
              <div className="divide-y divide-gray-200">
                {emailTabs[activeCategory]?.map((email) => (
                  <div 
                    key={email.id} 
                    className={`p-3 flex items-start cursor-pointer hover:bg-gray-50 hover:shadow-sm ${!email.read ? 'bg-blue-50' : ''}`}
                    onClick={() => handleEmailSelect(email)}
                  >
                    <div className="flex items-center mr-3">
                      <input 
                        type="checkbox" 
                        className="rounded text-blue-600 mr-3" 
                        onClick={(e) => e.stopPropagation()}
                      />
                      <button 
                        className={`p-1 ${email.starred ? 'text-yellow-500' : 'text-gray-400 hover:text-yellow-500'}`}
                        onClick={(e) => {
                          e.stopPropagation();
                          // Toggle star logic would go here
                        }}
                      >
                        <Star size={18} fill={email.starred ? 'currentColor' : 'none'} />
                      </button>
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-2">
                          <span className="font-medium text-gray-900 text-sm">{email.sender}</span>
                          {email.labels.map((label, index) => (
                            <span key={index} className="text-xs px-2 py-0.5 bg-gray-100 rounded-full text-gray-700">
                              {label}
                            </span>
                          ))}
                        </div>
                        <div className="text-xs text-gray-500 whitespace-nowrap">
                          {email.time}
                        </div>
                      </div>
                      <p className="text-sm font-medium text-gray-900 truncate mt-1">
                        {email.subject}
                      </p>
                      <p className="text-sm text-gray-500 truncate mt-1">
                        {email.preview}
                      </p>
                      {email.attachments && (
                        <div className="flex items-center mt-1 text-xs text-gray-500">
                          <Paperclip size={12} className="mr-1" />
                          <span>1 attachment</span>
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            /* Email View */
            <div className="flex-1 bg-white overflow-y-auto">
              {/* Email Header */}
              <div className="border-b border-gray-200 p-4">
                <div className="flex items-start justify-between">
                  <button 
                    onClick={handleBackToList}
                    className="p-1 text-gray-500 hover:text-gray-700 mr-2"
                  >
                    <ChevronLeft size={20} />
                  </button>
                  <div className="flex-1">
                    <h2 className="text-xl font-semibold text-gray-900">{selectedEmail.subject}</h2>
                    <div className="flex items-center mt-2 justify-between">
                      <div className="flex items-center">
                        <div className="w-10 h-10 bg-blue-500 rounded-full flex items-center justify-center text-white font-medium">
                          {selectedEmail.sender.charAt(0)}
                        </div>
                        <div className="ml-3">
                          <div className="flex items-center">
                            <span className="font-medium text-gray-900">{selectedEmail.sender}</span>
                            <span className="mx-1 text-gray-400">&lt;{selectedEmail.email}&gt;</span>
                            <span className="mx-2 text-gray-400">•</span>
                            <span className="text-sm text-gray-500">to me</span>
                          </div>
                          <div className="text-sm text-gray-500 mt-1">
                            {selectedEmail.time} • {selectedEmail.date}
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center space-x-2">
                        <button className="p-1 text-gray-500 hover:text-gray-700">
                          <Archive size={18} />
                        </button>
                        <button className="p-1 text-gray-500 hover:text-gray-700">
                          <Trash2 size={18} />
                        </button>
                        <button className="p-1 text-gray-500 hover:text-gray-700">
                          <MoreVertical size={18} />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Email Body */}
              <div className="p-6">
                <div className="prose max-w-none">
                  <p>Hello,</p>
                  <p>{selectedEmail.preview}</p>
                  <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nullam euismod, nisl eget aliquam ultricies, nunc nisl aliquet nunc, quis aliquam nisl nunc eu nisl. Nullam euismod, nisl eget aliquam ultricies, nunc nisl aliquet nunc, quis aliquam nisl nunc eu nisl.</p>
                  <p>Best regards,<br/>{selectedEmail.sender}</p>
                </div>

                {selectedEmail.attachments && (
                  <div className="mt-6 pt-6 border-t border-gray-200">
                    <h3 className="text-sm font-medium text-gray-900 mb-3">Attachments</h3>
                    <div className="flex items-center p-3 border border-gray-200 rounded-lg">
                      <div className="w-10 h-10 bg-gray-100 rounded flex items-center justify-center">
                        <FileText size={20} className="text-gray-500" />
                      </div>
                      <div className="ml-3">
                        <p className="text-sm font-medium text-gray-900">Q3_Report.pdf</p>
                        <p className="text-xs text-gray-500">2.4 MB</p>
                      </div>
                      <button className="ml-auto text-blue-600 text-sm font-medium">Download</button>
                    </div>
                  </div>
                )}
              </div>

              {/* Email Actions */}
              <div className="border-t border-gray-200 p-4">
                <div className="flex space-x-2">
                  <button className="px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700 flex items-center">
                    <Reply size={16} className="mr-2" />
                    Reply
                  </button>
                  <button className="px-4 py-2 border border-gray-300 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50 flex items-center">
                    <ReplyAll size={16} className="mr-2" />
                    Reply All
                  </button>
                  <button className="px-4 py-2 border border-gray-300 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50 flex items-center">
                    <Forward size={16} className="mr-2" />
                    Forward
                  </button>
                </div>

                <div className="mt-4">
                  <textarea 
                    placeholder="Reply to this email..."
                    className="w-full border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    rows="4"
                  ></textarea>
                  <div className="flex justify-between items-center mt-2">
                    <div className="flex items-center space-x-2">
                      <button className="p-2 text-gray-500 hover:text-gray-700">
                        <Paperclip size={18} />
                      </button>
                      <button className="p-2 text-gray-500 hover:text-gray-700">
                        <Tag size={18} />
                      </button>
                      <button className="p-2 text-gray-500 hover:text-gray-700">
                        <EmojiIcon />
                      </button>
                      <button className="p-2 text-gray-500 hover:text-gray-700">
                        <ImageIcon />
                      </button>
                      <button className="p-2 text-gray-500 hover:text-gray-700">
                        <LinkIcon />
                      </button>
                    </div>
                    <button className="px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700">
                      Send
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Compose Email Window - Gmail Style */}
      {composeOpen && (
        <div className="fixed bottom-0 right-16 bg-white rounded-t-lg shadow-xl border border-gray-200 w-96 h-96">
          {/* Window Header */}
          <div className="bg-gray-800 text-white px-4 py-2 rounded-t-lg flex justify-between items-center cursor-move">
            <h3 className="text-sm font-medium">New Message</h3>
            <div className="flex space-x-2">
              <button className="text-gray-400 hover:text-gray-200">−</button>
              <button className="text-gray-400 hover:text-gray-200">□</button>
              <button 
                className="text-gray-400 hover:text-gray-200"
                onClick={() => setComposeOpen(false)}
              >
                ×
              </button>
            </div>
          </div>

          <form onSubmit={handleSendEmail} className="h-full flex flex-col">
            {/* Recipient and Subject */}
            <div className="p-4 border-b border-gray-200">
              <div className="mb-3">
                <input
                  type="text"
                  name="to"
                  placeholder="To"
                  className="w-full py-1 px-0 border-0 border-b border-gray-300 focus:border-blue-500 focus:ring-0"
                  value={emailData.to}
                  onChange={handleInputChange}
                  required
                />
              </div>
              <div>
                <input
                  type="text"
                  name="subject"
                  placeholder="Subject"
                  className="w-full py-1 px-0 border-0 border-b border-gray-300 focus:border-blue-500 focus:ring-0"
                  value={emailData.subject}
                  onChange={handleInputChange}
                />
              </div>
            </div>

            {/* Email Body */}
            <div className="flex-1 p-4 overflow-auto">
              <textarea
                name="body"
                className="w-full h-full resize-none border-0 focus:ring-0"
                value={emailData.body}
                onChange={handleInputChange}
                required
              ></textarea>
            </div>

            {/* Action Buttons */}
            <div className="px-4 py-3 border-t border-gray-200 flex justify-between items-center">
              <button
                type="submit"
                className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded flex items-center space-x-1"
              >
                <Send size={16} />
                <span>Send</span>
              </button>
              <button
                type="button"
                className="text-gray-500 hover:text-gray-700 p-1"
                onClick={() => setComposeOpen(false)}
              >
                <TrashIcon />
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
};

// Icon components
const EmojiIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="10"></circle>
    <path d="M8 14s1.5 2 4 2 4-2 4-2"></path>
    <line x1="9" y1="9" x2="9.01" y2="9"></line>
    <line x1="15" y1="9" x2="15.01" y2="9"></line>
  </svg>
);

const ImageIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect>
    <circle cx="8.5" cy="8.5" r="1.5"></circle>
    <polyline points="21 15 16 10 5 21"></polyline>
  </svg>
);

const LinkIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"></path>
    <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"></path>
  </svg>
);

const TrashIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="3 6 5 6 21 6"></polyline>
    <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
  </svg>
);

export default EmailApp;