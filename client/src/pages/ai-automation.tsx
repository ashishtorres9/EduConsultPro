import { useState } from 'react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { AIChatbot } from '@/components/ai/ai-chatbot';
import { VoiceTranscription } from '@/components/ai/voice-transcription';
import { AutomationDashboard } from '@/components/ai/automation-dashboard';
import { Bot, Mic, Settings, MessageCircle } from 'lucide-react';

export function AIAutomationPage() {
  return (
    <div className="container mx-auto px-6 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">AI & Automation Center</h1>
        <p className="text-gray-600 mt-2">
          Intelligent automation features for Nepal education consultancy management
        </p>
      </div>

      <Tabs defaultValue="chatbot" className="space-y-6">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="chatbot" className="flex items-center space-x-2">
            <MessageCircle className="h-4 w-4" />
            <span>AI Chatbot</span>
          </TabsTrigger>
          <TabsTrigger value="voice" className="flex items-center space-x-2">
            <Mic className="h-4 w-4" />
            <span>Voice Notes</span>
          </TabsTrigger>
          <TabsTrigger value="automation" className="flex items-center space-x-2">
            <Settings className="h-4 w-4" />
            <span>Automation</span>
          </TabsTrigger>
          <TabsTrigger value="analytics" className="flex items-center space-x-2">
            <Bot className="h-4 w-4" />
            <span>Analytics</span>
          </TabsTrigger>
        </TabsList>

        <TabsContent value="chatbot" className="space-y-6">
          <div className="text-center mb-6">
            <h2 className="text-2xl font-semibold mb-2">AI Education Consultant</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Get instant answers about intake dates, visa requirements, university information, 
              and study abroad processes for Japan, Korea, Canada, and Australia.
            </p>
          </div>
          <AIChatbot />
        </TabsContent>

        <TabsContent value="voice" className="space-y-6">
          <div className="text-center mb-6">
            <h2 className="text-2xl font-semibold mb-2">Nepali Voice-to-Text Transcription</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Record counseling sessions in Nepali and get automatically transcribed notes, 
              summaries, and action items for better student management.
            </p>
          </div>
          <VoiceTranscription />
        </TabsContent>

        <TabsContent value="automation" className="space-y-6">
          <div className="text-center mb-6">
            <h2 className="text-2xl font-semibold mb-2">Automation Control Center</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Manage automated email notifications, deadline predictions, and system automation 
              for streamlined consultancy operations.
            </p>
          </div>
          <AutomationDashboard />
        </TabsContent>

        <TabsContent value="analytics" className="space-y-6">
          <div className="text-center mb-6">
            <h2 className="text-2xl font-semibold mb-2">AI Analytics & Insights</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              View automation performance metrics, AI interaction analytics, and system insights 
              for data-driven consultancy management.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* AI Performance Metrics */}
            <div className="bg-gradient-to-br from-blue-50 to-blue-100 p-6 rounded-lg">
              <div className="flex items-center space-x-3 mb-4">
                <div className="w-12 h-12 bg-blue-600 rounded-lg flex items-center justify-center">
                  <Bot className="h-6 w-6 text-white" />
                </div>
                <div>
                  <h3 className="font-semibold text-blue-900">AI Chatbot</h3>
                  <p className="text-blue-700 text-sm">FAQ Responses</p>
                </div>
              </div>
              <div className="space-y-2">
                <div className="flex justify-between">
                  <span className="text-sm text-blue-800">Questions Answered Today</span>
                  <span className="font-semibold text-blue-900">28</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-blue-800">Success Rate</span>
                  <span className="font-semibold text-blue-900">94%</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-blue-800">Avg Response Time</span>
                  <span className="font-semibold text-blue-900">1.2s</span>
                </div>
              </div>
            </div>

            {/* Email Automation Metrics */}
            <div className="bg-gradient-to-br from-green-50 to-green-100 p-6 rounded-lg">
              <div className="flex items-center space-x-3 mb-4">
                <div className="w-12 h-12 bg-green-600 rounded-lg flex items-center justify-center">
                  <MessageCircle className="h-6 w-6 text-white" />
                </div>
                <div>
                  <h3 className="font-semibold text-green-900">Email Automation</h3>
                  <p className="text-green-700 text-sm">Notifications</p>
                </div>
              </div>
              <div className="space-y-2">
                <div className="flex justify-between">
                  <span className="text-sm text-green-800">Emails Sent Today</span>
                  <span className="font-semibold text-green-900">15</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-green-800">Delivery Rate</span>
                  <span className="font-semibold text-green-900">98%</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-green-800">Open Rate</span>
                  <span className="font-semibold text-green-900">72%</span>
                </div>
              </div>
            </div>

            {/* Voice Transcription Metrics */}
            <div className="bg-gradient-to-br from-purple-50 to-purple-100 p-6 rounded-lg">
              <div className="flex items-center space-x-3 mb-4">
                <div className="w-12 h-12 bg-purple-600 rounded-lg flex items-center justify-center">
                  <Mic className="h-6 w-6 text-white" />
                </div>
                <div>
                  <h3 className="font-semibold text-purple-900">Voice Transcription</h3>
                  <p className="text-purple-700 text-sm">Session Notes</p>
                </div>
              </div>
              <div className="space-y-2">
                <div className="flex justify-between">
                  <span className="text-sm text-purple-800">Sessions Processed</span>
                  <span className="font-semibold text-purple-900">8</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-purple-800">Accuracy Rate</span>
                  <span className="font-semibold text-purple-900">91%</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-purple-800">Time Saved</span>
                  <span className="font-semibold text-purple-900">4.2h</span>
                </div>
              </div>
            </div>
          </div>

          {/* Recent AI Activities */}
          <div className="bg-white border rounded-lg p-6">
            <h3 className="font-semibold mb-4">Recent AI Activities</h3>
            <div className="space-y-3">
              <div className="flex items-center space-x-3 py-2 border-b">
                <MessageCircle className="h-4 w-4 text-blue-600" />
                <div className="flex-1">
                  <p className="text-sm">AI answered: "What is Japan intake date?"</p>
                  <p className="text-xs text-gray-500">2 minutes ago</p>
                </div>
              </div>
              <div className="flex items-center space-x-3 py-2 border-b">
                <Settings className="h-4 w-4 text-green-600" />
                <div className="flex-1">
                  <p className="text-sm">Document reminder sent to Ram Sharma</p>
                  <p className="text-xs text-gray-500">15 minutes ago</p>
                </div>
              </div>
              <div className="flex items-center space-x-3 py-2 border-b">
                <Mic className="h-4 w-4 text-purple-600" />
                <div className="flex-1">
                  <p className="text-sm">Voice session transcribed for Maya Gurung</p>
                  <p className="text-xs text-gray-500">1 hour ago</p>
                </div>
              </div>
              <div className="flex items-center space-x-3 py-2">
                <Bot className="h-4 w-4 text-orange-600" />
                <div className="flex-1">
                  <p className="text-sm">Delay prediction: High risk for Sita Poudel</p>
                  <p className="text-xs text-gray-500">2 hours ago</p>
                </div>
              </div>
            </div>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}