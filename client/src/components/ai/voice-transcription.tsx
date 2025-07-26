import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { Mic, MicOff, FileText, CheckCircle } from 'lucide-react';
import { useMutation } from '@tanstack/react-query';

interface TranscriptionResult {
  transcription: string;
  summary: string;
  actionItems: string[];
}

export function VoiceTranscription() {
  const [audioText, setAudioText] = useState('');
  const [language, setLanguage] = useState<'nepali' | 'english'>('nepali');
  const [isRecording, setIsRecording] = useState(false);
  const [result, setResult] = useState<TranscriptionResult | null>(null);

  const transcribeMutation = useMutation({
    mutationFn: async ({ audioText, language }: { audioText: string; language: 'nepali' | 'english' }) => {
      const response = await fetch('/api/ai/transcribe', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ audioText, language }),
      });
      
      if (!response.ok) {
        throw new Error('Failed to process transcription');
      }
      
      return response.json() as Promise<TranscriptionResult>;
    },
    onSuccess: (data) => {
      setResult(data);
    },
  });

  const handleTranscribe = () => {
    if (!audioText.trim()) return;
    transcribeMutation.mutate({ audioText, language });
  };

  const simulateRecording = () => {
    setIsRecording(!isRecording);
    if (!isRecording) {
      // Simulate recording - in real app, this would use Web Audio API
      setTimeout(() => {
        setIsRecording(false);
        setAudioText(`
          Student ra counselor ko conversation:
          
          Counselor: Tapai ko Japan ma study garna chahana chha?
          Student: Ha, ma computer science padna chahanchhu.
          Counselor: Ramro chha. IELTS score kata chha?
          Student: 6.5 overall chha, maile test liyeko thiye last month.
          Counselor: University of Tokyo apply garna sakchha. April intake ko lagi December samma documents ready garna parchha.
          Student: Ke ke documents chahinchha?
          Counselor: Academic transcripts, IELTS certificate, Statement of Purpose, ani financial documents.
          Student: Financial documents ma ke ke chha?
          Counselor: Bank statement, sponsor letter if any, ani tuition fee deposit receipt.
          Student: Ok, ma prepare garchhu. Next meeting kati ma?
          Counselor: Arko week Thursday 2 PM ma aunu. Documents list email gardinu.
        `);
      }, 3000);
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      {/* Recording & Input Section */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Mic className="h-5 w-5" />
            <span>Voice Recording & Transcription</span>
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center space-x-4">
            <Select value={language} onValueChange={(value: 'nepali' | 'english') => setLanguage(value)}>
              <SelectTrigger className="w-40">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="nepali">Nepali/English Mix</SelectItem>
                <SelectItem value="english">English Only</SelectItem>
              </SelectContent>
            </Select>
            
            <Button
              onClick={simulateRecording}
              variant={isRecording ? "destructive" : "default"}
              className="flex items-center space-x-2"
            >
              {isRecording ? <MicOff className="h-4 w-4" /> : <Mic className="h-4 w-4" />}
              <span>{isRecording ? 'Stop Recording' : 'Start Recording'}</span>
            </Button>
          </div>

          {isRecording && (
            <div className="flex items-center space-x-2 text-red-600">
              <div className="w-3 h-3 bg-red-600 rounded-full animate-pulse"></div>
              <span>Recording in progress...</span>
            </div>
          )}

          <div>
            <label className="text-sm font-medium">Audio Text / Manual Input:</label>
            <Textarea
              placeholder="Enter transcribed text here or use voice recording..."
              value={audioText}
              onChange={(e) => setAudioText(e.target.value)}
              rows={8}
              className="mt-2"
            />
          </div>

          <Button
            onClick={handleTranscribe}
            disabled={!audioText.trim() || transcribeMutation.isPending}
            className="w-full"
          >
            {transcribeMutation.isPending ? 'Processing...' : 'Generate Summary & Action Items'}
          </Button>
        </CardContent>
      </Card>

      {/* Results Section */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <FileText className="h-5 w-5" />
            <span>Session Summary</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          {result ? (
            <div className="space-y-6">
              {/* Cleaned Transcription */}
              <div>
                <h3 className="font-semibold text-sm mb-2 flex items-center space-x-2">
                  <CheckCircle className="h-4 w-4 text-green-600" />
                  <span>Cleaned Transcription</span>
                </h3>
                <div className="bg-gray-50 p-3 rounded-lg">
                  <p className="text-sm whitespace-pre-wrap">{result.transcription}</p>
                </div>
              </div>

              {/* Summary */}
              <div>
                <h3 className="font-semibold text-sm mb-2">Key Discussion Points</h3>
                <div className="bg-blue-50 p-3 rounded-lg">
                  <p className="text-sm">{result.summary}</p>
                </div>
              </div>

              {/* Action Items */}
              <div>
                <h3 className="font-semibold text-sm mb-2">Action Items</h3>
                <div className="space-y-2">
                  {result.actionItems.map((item, index) => (
                    <div key={index} className="flex items-start space-x-2">
                      <Badge variant="outline" className="text-xs">
                        {index + 1}
                      </Badge>
                      <p className="text-sm flex-1">{item}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Quick Actions */}
              <div className="flex flex-wrap gap-2 pt-4 border-t">
                <Button size="sm" variant="outline">Save to Student File</Button>
                <Button size="sm" variant="outline">Email Summary</Button>
                <Button size="sm" variant="outline">Schedule Follow-up</Button>
              </div>
            </div>
          ) : (
            <div className="text-center py-8 text-gray-500">
              <FileText className="h-12 w-12 mx-auto mb-4 opacity-50" />
              <p>Record or enter audio text to generate summary and action items</p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}