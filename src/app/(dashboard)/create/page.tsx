'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { toast } from 'sonner';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { styles } from '@/data/styles';
import { ToneType, LengthPreference } from '@/types';

const tones: { value: ToneType; label: string; description: string }[] = [
  { value: 'narrative', label: 'Narrative', description: 'Storytelling approach with scenes and characters' },
  { value: 'investigative', label: 'Investigative', description: 'Deep-dive research and fact-finding' },
  { value: 'reflective', label: 'Reflective', description: 'Thoughtful analysis and personal insight' },
  { value: 'critical', label: 'Critical', description: 'Analytical examination and evaluation' },
  { value: 'conversational', label: 'Conversational', description: 'Casual, engaging, and accessible' },
];

const lengths: { value: LengthPreference; label: string; words: string }[] = [
  { value: 'short', label: 'Short', words: '800-1,000 words' },
  { value: 'medium', label: 'Medium', words: '1,200-1,800 words' },
  { value: 'long', label: 'Long', words: '2,000-2,500 words' },
];

export default function CreateArticlePage() {
  const router = useRouter();
  const [topic, setTopic] = useState('');
  const [selectedStyle, setSelectedStyle] = useState<string>('');
  const [tone, setTone] = useState<ToneType>('narrative');
  const [length, setLength] = useState<LengthPreference>('medium');
  const [thesis, setThesis] = useState('');
  const [showAdvanced, setShowAdvanced] = useState(false);
  const [advancedOptions, setAdvancedOptions] = useState({
    geographicFocus: '',
    timePeriod: '',
    audienceType: '',
  });
  const [isGenerating, setIsGenerating] = useState(false);

  const handleGenerate = async () => {
    if (!topic.trim()) {
      toast.error('Please enter a topic');
      return;
    }
    if (!selectedStyle) {
      toast.error('Please select a writing style');
      return;
    }

    setIsGenerating(true);
    
    // TODO: Implement actual generation API call
    toast.info('Generation feature coming soon!', {
      description: 'The article generation pipeline is being implemented.',
    });
    
    setIsGenerating(false);
  };

  const selectedStyleProfile = styles.find(s => s.name === selectedStyle);

  return (
    <div className="p-8 max-w-4xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Create New Article</h1>
        <p className="text-gray-600 mt-1">
          Enter your topic and select a writing style to generate your article
        </p>
      </div>

      <div className="space-y-8">
        {/* Topic Input */}
        <Card>
          <CardHeader>
            <CardTitle>Topic</CardTitle>
            <CardDescription>
              What would you like to write about? Be specific for better results.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Textarea
              placeholder="e.g., The rise of urban beekeeping in Brooklyn and its impact on local ecosystems"
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
              className="min-h-[100px]"
            />
          </CardContent>
        </Card>

        {/* Style Selection */}
        <Card>
          <CardHeader>
            <CardTitle>Writing Style</CardTitle>
            <CardDescription>
              Choose the editorial voice for your article
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {styles.map((style) => (
                <button
                  key={style.name}
                  type="button"
                  onClick={() => setSelectedStyle(style.name)}
                  className={`p-4 rounded-lg border-2 text-left transition-all ${
                    selectedStyle === style.name
                      ? 'border-blue-500 bg-blue-50'
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <h3 className="font-semibold text-gray-900">{style.displayName}</h3>
                  <p className="text-sm text-gray-600 mt-1">{style.description}</p>
                </button>
              ))}
            </div>
            
            {selectedStyleProfile && (
              <div className="mt-4 p-4 bg-gray-50 rounded-lg">
                <h4 className="font-medium text-gray-900 mb-2">Style Characteristics</h4>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                  <div>
                    <span className="text-gray-500">Narrative Depth</span>
                    <div className="font-medium">{selectedStyleProfile.characteristics.narrativeDepth}/10</div>
                  </div>
                  <div>
                    <span className="text-gray-500">Complexity</span>
                    <div className="font-medium">{selectedStyleProfile.characteristics.sentenceComplexity}/10</div>
                  </div>
                  <div>
                    <span className="text-gray-500">Formality</span>
                    <div className="font-medium">{selectedStyleProfile.characteristics.formalityLevel}/10</div>
                  </div>
                  <div>
                    <span className="text-gray-500">Opening Style</span>
                    <div className="font-medium capitalize">{selectedStyleProfile.structure.openingStyle}</div>
                  </div>
                </div>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Tone and Length */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Card>
            <CardHeader>
              <CardTitle>Tone</CardTitle>
              <CardDescription>Choose the overall tone of your article</CardDescription>
            </CardHeader>
            <CardContent>
              <Select value={tone} onValueChange={(v) => setTone(v as ToneType)}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {tones.map((t) => (
                    <SelectItem key={t.value} value={t.value}>
                      <div>
                        <div className="font-medium">{t.label}</div>
                        <div className="text-xs text-gray-500">{t.description}</div>
                      </div>
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Length</CardTitle>
              <CardDescription>Target word count for your article</CardDescription>
            </CardHeader>
            <CardContent>
              <Select value={length} onValueChange={(v) => setLength(v as LengthPreference)}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {lengths.map((l) => (
                    <SelectItem key={l.value} value={l.value}>
                      <div>
                        <div className="font-medium">{l.label}</div>
                        <div className="text-xs text-gray-500">{l.words}</div>
                      </div>
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </CardContent>
          </Card>
        </div>

        {/* Optional Thesis */}
        <Card>
          <CardHeader>
            <CardTitle>Thesis (Optional)</CardTitle>
            <CardDescription>
              Provide a specific angle or argument for your article
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Input
              placeholder="e.g., Urban beekeeping represents a broader cultural shift toward sustainability"
              value={thesis}
              onChange={(e) => setThesis(e.target.value)}
            />
          </CardContent>
        </Card>

        {/* Advanced Options */}
        <Card>
          <CardHeader>
            <button
              type="button"
              onClick={() => setShowAdvanced(!showAdvanced)}
              className="flex items-center justify-between w-full"
            >
              <div>
                <CardTitle>Advanced Options</CardTitle>
                <CardDescription>Additional parameters for fine-tuning</CardDescription>
              </div>
              <svg
                className={`h-5 w-5 transition-transform ${showAdvanced ? 'rotate-180' : ''}`}
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={1.5}
                stroke="currentColor"
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="m19.5 8.25-7.5 7.5-7.5-7.5" />
              </svg>
            </button>
          </CardHeader>
          {showAdvanced && (
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="geographicFocus">Geographic Focus</Label>
                  <Input
                    id="geographicFocus"
                    placeholder="e.g., Brooklyn, New York"
                    value={advancedOptions.geographicFocus}
                    onChange={(e) => setAdvancedOptions({
                      ...advancedOptions,
                      geographicFocus: e.target.value
                    })}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="timePeriod">Time Period</Label>
                  <Input
                    id="timePeriod"
                    placeholder="e.g., 2020-present"
                    value={advancedOptions.timePeriod}
                    onChange={(e) => setAdvancedOptions({
                      ...advancedOptions,
                      timePeriod: e.target.value
                    })}
                  />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="audienceType">Target Audience</Label>
                <Input
                  id="audienceType"
                  placeholder="e.g., General readers, Industry professionals"
                  value={advancedOptions.audienceType}
                  onChange={(e) => setAdvancedOptions({
                    ...advancedOptions,
                    audienceType: e.target.value
                  })}
                />
              </div>
            </CardContent>
          )}
        </Card>

        {/* Generate Button */}
        <div className="flex items-center justify-end gap-4">
          <Button
            variant="outline"
            onClick={() => router.push('/dashboard')}
          >
            Cancel
          </Button>
          <Button
            onClick={handleGenerate}
            disabled={isGenerating || !topic.trim() || !selectedStyle}
            className="min-w-[150px]"
          >
            {isGenerating ? 'Generating...' : 'Generate Article'}
          </Button>
        </div>
      </div>
    </div>
  );
}
