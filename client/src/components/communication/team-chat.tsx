import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { 
  MessageCircle, 
  Send, 
  Hash, 
  Users, 
  Settings, 
  Plus,
  Phone,
  Video,
  MoreVertical
} from 'lucide-react';
import { useAuth } from '@/hooks/use-auth';

interface Message {
  id: string;
  text: string;
  sender: string;
  timestamp: Date;
  channel: string;
  type: 'message' | 'system';
}

interface Channel {
  id: string;
  name: string;
  description: string;
  memberCount: number;
  unreadCount: number;
  isPrivate: boolean;
}

export function TeamChat() {
  const { user } = useAuth();
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      text: 'Good morning team! Ready for another successful day helping Nepal students achieve their dreams!',
      sender: 'Priya Sharma',
      timestamp: new Date(Date.now() - 3600000),
      channel: 'general',
      type: 'message'
    },
    {
      id: '2',
      text: 'Ram Sharma just got his Japan visa approved! 🎉',
      sender: 'Raj Poudel',
      timestamp: new Date(Date.now() - 1800000),
      channel: 'general',
      type: 'message'
    },
    {
      id: '3',
      text: 'New inquiry from Maya Gurung for Canada programs. I\'ll handle the initial counseling.',
      sender: 'Sunita Thapa',
      timestamp: new Date(Date.now() - 900000),
      channel: 'students',
      type: 'message'
    },
    {
      id: '4',
      text: 'University of Toronto has extended deadline for Spring intake to March 15th',
      sender: 'System',
      timestamp: new Date(Date.now() - 300000),
      channel: 'announcements',
      type: 'system'
    }
  ]);

  const [channels] = useState<Channel[]>([
    { id: 'general', name: 'General', description: 'General team discussions', memberCount: 8, unreadCount: 2, isPrivate: false },
    { id: 'students', name: 'Student Updates', description: 'Student case discussions', memberCount: 6, unreadCount: 1, isPrivate: false },
    { id: 'announcements', name: 'Announcements', description: 'Important updates', memberCount: 8, unreadCount: 0, isPrivate: false },
    { id: 'japan-team', name: 'Japan Team', description: 'Japan application specialists', memberCount: 3, unreadCount: 0, isPrivate: true },
    { id: 'canada-team', name: 'Canada Team', description: 'Canada application specialists', memberCount: 4, unreadCount: 3, isPrivate: true }
  ]);

  const [selectedChannel, setSelectedChannel] = useState('general');
  const [newMessage, setNewMessage] = useState('');
  const [onlineUsers] = useState([
    { name: 'Priya Sharma', role: 'Senior Counselor', status: 'online' },
    { name: 'Raj Poudel', role: 'Visa Specialist', status: 'online' },
    { name: 'Sunita Thapa', role: 'Counselor', status: 'away' },
    { name: 'Bikash KC', role: 'Document Officer', status: 'online' },
    { name: 'Sita Gurung', role: 'Admin', status: 'busy' }
  ]);

  const filteredMessages = messages.filter(msg => msg.channel === selectedChannel);

  const sendMessage = () => {
    if (!newMessage.trim()) return;

    const message: Message = {
      id: Date.now().toString(),
      text: newMessage,
      sender: user?.username || 'You',
      timestamp: new Date(),
      channel: selectedChannel,
      type: 'message'
    };

    setMessages(prev => [...prev, message]);
    setNewMessage('');
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'online': return 'bg-green-500';
      case 'away': return 'bg-yellow-500';
      case 'busy': return 'bg-red-500';
      default: return 'bg-gray-500';
    }
  };

  const getChannelIcon = (channel: Channel) => {
    return channel.isPrivate ? <Users className="h-4 w-4" /> : <Hash className="h-4 w-4" />;
  };

  return (
    <div className="flex h-[700px] bg-white border rounded-lg overflow-hidden">
      {/* Sidebar */}
      <div className="w-80 bg-gray-50 border-r flex flex-col">
        {/* Header */}
        <div className="p-4 border-b">
          <h2 className="font-semibold text-lg">EduConsult Pro Team</h2>
          <p className="text-sm text-gray-600">Nepal Education Consultancy</p>
        </div>

        {/* Channels */}
        <div className="flex-1 overflow-y-auto">
          <div className="p-3">
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-sm font-medium text-gray-700">Channels</h3>
              <Button size="sm" variant="ghost" className="h-6 w-6 p-0">
                <Plus className="h-4 w-4" />
              </Button>
            </div>
            
            <div className="space-y-1">
              {channels.map((channel) => (
                <button
                  key={channel.id}
                  onClick={() => setSelectedChannel(channel.id)}
                  className={`w-full flex items-center justify-between p-2 rounded text-sm hover:bg-gray-100 ${
                    selectedChannel === channel.id ? 'bg-blue-100 text-blue-700' : 'text-gray-700'
                  }`}
                >
                  <div className="flex items-center space-x-2">
                    {getChannelIcon(channel)}
                    <span className="truncate">{channel.name}</span>
                  </div>
                  {channel.unreadCount > 0 && (
                    <Badge variant="destructive" className="h-5 text-xs">
                      {channel.unreadCount}
                    </Badge>
                  )}
                </button>
              ))}
            </div>
          </div>

          <Separator />

          {/* Online Users */}
          <div className="p-3">
            <h3 className="text-sm font-medium text-gray-700 mb-3">Team Members ({onlineUsers.length})</h3>
            <div className="space-y-2">
              {onlineUsers.map((user, index) => (
                <div key={index} className="flex items-center space-x-2 p-1 rounded hover:bg-gray-100">
                  <div className="relative">
                    <Avatar className="h-6 w-6">
                      <AvatarFallback className="text-xs">
                        {user.name.split(' ').map(n => n[0]).join('')}
                      </AvatarFallback>
                    </Avatar>
                    <div className={`absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full border-2 border-white ${getStatusColor(user.status)}`}></div>
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-gray-900 truncate">{user.name}</p>
                    <p className="text-xs text-gray-500 truncate">{user.role}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Main Chat Area */}
      <div className="flex-1 flex flex-col">
        {/* Chat Header */}
        <div className="p-4 border-b flex items-center justify-between">
          <div className="flex items-center space-x-2">
            {getChannelIcon(channels.find(c => c.id === selectedChannel)!)}
            <div>
              <h3 className="font-semibold">{channels.find(c => c.id === selectedChannel)?.name}</h3>
              <p className="text-sm text-gray-600">
                {channels.find(c => c.id === selectedChannel)?.description}
              </p>
            </div>
          </div>
          
          <div className="flex items-center space-x-2">
            <Button size="sm" variant="ghost">
              <Phone className="h-4 w-4" />
            </Button>
            <Button size="sm" variant="ghost">
              <Video className="h-4 w-4" />
            </Button>
            <Button size="sm" variant="ghost">
              <MoreVertical className="h-4 w-4" />
            </Button>
          </div>
        </div>

        {/* Messages */}
        <ScrollArea className="flex-1 p-4">
          <div className="space-y-4">
            {filteredMessages.map((message) => (
              <div key={message.id} className={`flex space-x-3 ${message.type === 'system' ? 'justify-center' : ''}`}>
                {message.type === 'system' ? (
                  <div className="bg-blue-50 text-blue-800 px-4 py-2 rounded-full text-sm">
                    {message.text}
                  </div>
                ) : (
                  <>
                    <Avatar className="h-8 w-8">
                      <AvatarFallback className="text-xs">
                        {message.sender.split(' ').map(n => n[0]).join('')}
                      </AvatarFallback>
                    </Avatar>
                    <div className="flex-1 space-y-1">
                      <div className="flex items-center space-x-2">
                        <span className="font-medium text-sm">{message.sender}</span>
                        <span className="text-xs text-gray-500">
                          {message.timestamp.toLocaleTimeString()}
                        </span>
                      </div>
                      <p className="text-sm text-gray-900 whitespace-pre-wrap">{message.text}</p>
                    </div>
                  </>
                )}
              </div>
            ))}
          </div>
        </ScrollArea>

        {/* Message Input */}
        <div className="p-4 border-t">
          <div className="flex space-x-2">
            <Input
              placeholder={`Message #${channels.find(c => c.id === selectedChannel)?.name}...`}
              value={newMessage}
              onChange={(e) => setNewMessage(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && sendMessage()}
              className="flex-1"
            />
            <Button onClick={sendMessage} disabled={!newMessage.trim()}>
              <Send className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}