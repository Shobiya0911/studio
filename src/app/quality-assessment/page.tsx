'use client';

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Loader2, Wand2 } from 'lucide-react';
import { assessSemenDoseQuality, AssessSemenDoseQualityOutput } from '@/ai/flows/ai-assisted-quality-assessment';
import Image from 'next/image';
import { useToast } from "@/hooks/use-toast"

export default function QualityAssessmentPage() {
  const [semenDetails, setSemenDetails] = useState('');
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [assessment, setAssessment] = useState<AssessSemenDoseQualityOutput | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      setImageFile(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!imagePreview || !semenDetails) {
      toast({
        variant: "destructive",
        title: "Missing Information",
        description: "Please provide both an image and semen details.",
      });
      return;
    }

    setIsLoading(true);
    setAssessment(null);

    try {
      const result = await assessSemenDoseQuality({
        imageDataUri: imagePreview,
        semenDetails,
      });
      setAssessment(result);
    } catch (err) {
      toast({
        variant: "destructive",
        title: "Assessment Failed",
        description: "Failed to assess quality. Please try again.",
      });
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="grid gap-6 md:grid-cols-2">
      <Card>
        <CardHeader>
          <CardTitle>AI-Driven Quality Assessment</CardTitle>
          <CardDescription>
            Upload an image and details to get an AI-powered quality assessment.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="semen-image">Semen Dose Image</Label>
              <Input id="semen-image" type="file" accept="image/*" onChange={handleImageChange} />
            </div>
            {imagePreview && (
              <div className="w-full aspect-video relative overflow-hidden rounded-md border">
                <Image src={imagePreview} alt="Semen dose preview" fill className="object-cover" />
              </div>
            )}
            <div className="space-y-2">
              <Label htmlFor="semen-details">Semen Details</Label>
              <Textarea
                id="semen-details"
                placeholder="e.g., Source: Boar A1, Collection Date: 2024-05-01, Motility: 95%..."
                value={semenDetails}
                onChange={(e) => setSemenDetails(e.target.value)}
                rows={4}
              />
            </div>
            <Button type="submit" disabled={isLoading || !imageFile || !semenDetails} className="w-full">
              {isLoading ? (
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              ) : (
                <Wand2 className="mr-2 h-4 w-4" />
              )}
              Assess Quality
            </Button>
          </form>
        </CardContent>
      </Card>
      <Card>
        <CardHeader>
          <CardTitle>Assessment Result</CardTitle>
          <CardDescription>
            The AI's analysis of the provided semen dose.
          </CardDescription>
        </CardHeader>
        <CardContent>
          {isLoading && (
            <div className="flex items-center justify-center py-10">
              <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
            </div>
          )}
          {assessment && (
            <div className="space-y-6">
              <div>
                <h3 className="font-semibold text-lg">Viability</h3>
                <p className="text-muted-foreground">{assessment.qualityAssessment.viability}</p>
              </div>
              <div>
                <h3 className="font-semibold text-lg">Anomalies Detected</h3>
                <p className="text-muted-foreground">{assessment.qualityAssessment.anomalies}</p>
              </div>
              <div>
                <h3 className="font-semibold text-lg">Storage Recommendations</h3>
                <p className="text-muted-foreground">{assessment.qualityAssessment.recommendations}</p>
              </div>
            </div>
          )}
          {!isLoading && !assessment && (
            <div className="text-center py-10 text-muted-foreground h-full flex flex-col items-center justify-center">
              <Beaker className="h-12 w-12 mb-4" />
              <p>Results will appear here once you submit an assessment.</p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
