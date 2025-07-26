import { useState } from 'react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { TeamChat } from '@/components/communication/team-chat';
import { StudentPortal } from '@/components/communication/student-portal';
import { BulkMessaging } from '@/components/communication/bulk-messaging';
import { MessageCircle, Users, Send, Phone } from 'lucide-react';

export function CommunicationPage() {
  return (
    <div className="container mx-auto px-6 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Communication Hub</h1>
        <p className="text-gray-600 mt-2">
          Complete communication center with team chat, student portal, and Nepal-specific messaging via MNotify, Sparrow SMS & WhatsApp
        </p>
      </div>

      <Tabs defaultValue="team-chat" className="space-y-6">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="team-chat" className="flex items-center space-x-2">
            <MessageCircle className="h-4 w-4" />
            <span>Team Chat</span>
          </TabsTrigger>
          <TabsTrigger value="student-portal" className="flex items-center space-x-2">
            <Users className="h-4 w-4" />
            <span>Student Portal</span>
          </TabsTrigger>
          <TabsTrigger value="bulk-messaging" className="flex items-center space-x-2">
            <Send className="h-4 w-4" />
            <span>Bulk Messaging</span>
          </TabsTrigger>
          <TabsTrigger value="contacts" className="flex items-center space-x-2">
            <Phone className="h-4 w-4" />
            <span>Contacts</span>
          </TabsTrigger>
        </TabsList>

        <TabsContent value="team-chat" className="space-y-6">
          <div className="text-center mb-6">
            <h2 className="text-2xl font-semibold mb-2">Internal Team Chat</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Collaborate with your team in real-time. Discuss student cases, share updates, 
              and coordinate consultancy operations with dedicated channels.
            </p>
          </div>
          <TeamChat />
        </TabsContent>

        <TabsContent value="student-portal" className="space-y-6">
          <div className="text-center mb-6">
            <h2 className="text-2xl font-semibold mb-2">Student Self-Service Portal</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Students can view their application status, upload documents, track progress, 
              and communicate with their counselors through this dedicated portal.
            </p>
          </div>
          <StudentPortal />
        </TabsContent>

        <TabsContent value="bulk-messaging" className="space-y-6">
          <div className="text-center mb-6">
            <h2 className="text-2xl font-semibold mb-2">Bulk Communication Center</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Send bulk messages via Email, SMS (MNotify & Sparrow SMS), and WhatsApp. 
              Perfect for announcements, reminders, and important updates to students.
            </p>
          </div>
          <BulkMessaging />
        </TabsContent>

        <TabsContent value="contacts" className="space-y-6">
          <div className="text-center mb-6">
            <h2 className="text-2xl font-semibold mb-2">Communication Contacts & Settings</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Manage your Nepal communication gateway settings, API configurations, 
              and contact preferences for seamless messaging operations.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* Nepal SMS Gateways */}
            <div className="bg-gradient-to-br from-green-50 to-green-100 p-6 rounded-lg">
              <div className="flex items-center space-x-3 mb-4">
                <div className="w-12 h-12 bg-green-600 rounded-lg flex items-center justify-center">
                  <Phone className="h-6 w-6 text-white" />
                </div>
                <div>
                  <h3 className="font-semibold text-green-900">MNotify SMS</h3>
                  <p className="text-green-700 text-sm">Nepal SMS Gateway</p>
                </div>
              </div>
              <div className="space-y-2">
                <div className="flex justify-between">
                  <span className="text-sm text-green-800">Status</span>
                  <span className="font-semibold text-green-900">Connected</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-green-800">Balance</span>
                  <span className="font-semibold text-green-900">1,250 SMS</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-green-800">Rate</span>
                  <span className="font-semibold text-green-900">NPR 2.5/SMS</span>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-blue-50 to-blue-100 p-6 rounded-lg">
              <div className="flex items-center space-x-3 mb-4">
                <div className="w-12 h-12 bg-blue-600 rounded-lg flex items-center justify-center">
                  <Phone className="h-6 w-6 text-white" />
                </div>
                <div>
                  <h3 className="font-semibold text-blue-900">Sparrow SMS</h3>
                  <p className="text-blue-700 text-sm">Nepal SMS Gateway</p>
                </div>
              </div>
              <div className="space-y-2">
                <div className="flex justify-between">
                  <span className="text-sm text-blue-800">Status</span>
                  <span className="font-semibold text-blue-900">Connected</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-blue-800">Balance</span>
                  <span className="font-semibold text-blue-900">890 SMS</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-blue-800">Rate</span>
                  <span className="font-semibold text-blue-900">NPR 2.8/SMS</span>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-green-50 to-green-100 p-6 rounded-lg">
              <div className="flex items-center space-x-3 mb-4">
                <div className="w-12 h-12 bg-green-500 rounded-lg flex items-center justify-center">
                  <MessageCircle className="h-6 w-6 text-white" />
                </div>
                <div>
                  <h3 className="font-semibold text-green-900">WhatsApp Business</h3>
                  <p className="text-green-700 text-sm">Meta Business API</p>
                </div>
              </div>
              <div className="space-y-2">
                <div className="flex justify-between">
                  <span className="text-sm text-green-800">Status</span>
                  <span className="font-semibold text-green-900">Setup Required</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-green-800">Messages Today</span>
                  <span className="font-semibold text-green-900">1,000 limit</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-green-800">Rate</span>
                  <span className="font-semibold text-green-900">Free (24h)</span>
                </div>
              </div>
            </div>
          </div>

          {/* Communication Statistics */}
          <div className="bg-white border rounded-lg p-6">
            <h3 className="font-semibold mb-4">Today's Communication Activity</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="text-center">
                <div className="text-2xl font-bold text-blue-600">45</div>
                <div className="text-sm text-gray-600">Emails Sent</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-green-600">28</div>
                <div className="text-sm text-gray-600">SMS Sent</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-purple-600">16</div>
                <div className="text-sm text-gray-600">WhatsApp Messages</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-orange-600">12</div>
                <div className="text-sm text-gray-600">Team Messages</div>
              </div>
            </div>
          </div>

          {/* Recent Communication Activity */}
          <div className="bg-white border rounded-lg p-6">
            <h3 className="font-semibold mb-4">Recent Communication Activity</h3>
            <div className="space-y-3">
              <div className="flex items-center space-x-3 py-2 border-b">
                <MessageCircle className="h-4 w-4 text-green-600" />
                <div className="flex-1">
                  <p className="text-sm">Document reminder sent to Ram Sharma via WhatsApp</p>
                  <p className="text-xs text-gray-500">15 minutes ago</p>
                </div>
              </div>
              <div className="flex items-center space-x-3 py-2 border-b">
                <Phone className="h-4 w-4 text-blue-600" />
                <div className="flex-1">
                  <p className="text-sm">Bulk SMS sent to 25 students about new Japan intake</p>
                  <p className="text-xs text-gray-500">1 hour ago</p>
                </div>
              </div>
              <div className="flex items-center space-x-3 py-2 border-b">
                <Send className="h-4 w-4 text-purple-600" />
                <div className="flex-1">
                  <p className="text-sm">Email campaign: Visa interview preparation tips</p>
                  <p className="text-xs text-gray-500">3 hours ago</p>
                </div>
              </div>
              <div className="flex items-center space-x-3 py-2">
                <MessageCircle className="h-4 w-4 text-orange-600" />
                <div className="flex-1">
                  <p className="text-sm">Team chat: New university partnership discussion</p>
                  <p className="text-xs text-gray-500">4 hours ago</p>
                </div>
              </div>
            </div>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}