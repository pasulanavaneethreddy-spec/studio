'use client';

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';

export function ColorCustomizer() {
  const [textColor, setTextColor] = useState('#006400'); // Default to dark green
  const [bgColor, setBgColor] = useState('#f8f9fa'); // Default to a light gray

  return (
    <section className="py-12 md:py-20 bg-card">
      <div className="container mx-auto px-4 md:px-6">
        <Card className="max-w-3xl mx-auto shadow-lg">
          <CardHeader>
            <CardTitle className="font-headline text-3xl text-primary">Customize Your View</CardTitle>
            <CardDescription>
              Select text and background colors to see how they look. The original request mentioned red and green text.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-2 gap-8 items-center">
              <div className="space-y-6">
                <div className="flex items-center gap-4">
                  <Label htmlFor="text-color" className="font-semibold">Text Color</Label>
                  <Input
                    id="text-color"
                    type="color"
                    value={textColor}
                    onChange={(e) => setTextColor(e.target.value)}
                    className="w-16 h-10 p-1"
                  />
                </div>
                <div className="flex items-center gap-4">
                  <Label htmlFor="bg-color" className="font-semibold">Background Color</Label>
                  <Input
                    id="bg-color"
                    type="color"
                    value={bgColor}
                    onChange={(e) => setBgColor(e.target.value)}
                    className="w-16 h-10 p-1"
                  />
                </div>
                 <div className="space-y-2">
                    <p className="text-sm text-muted-foreground">Quick Presets:</p>
                    <div className="flex flex-wrap gap-2">
                        <Button variant="outline" onClick={() => {setTextColor('#8B0000'); setBgColor('#f8f9fa')}} >Red Text</Button>
                        <Button variant="outline" onClick={() => {setTextColor('#006400'); setBgColor('#f8f9fa')}} >Green Text</Button>
                    </div>
                </div>
              </div>
              <div
                className="p-8 rounded-lg transition-colors duration-300 flex items-center justify-center min-h-[180px] border shadow-inner"
                style={{ backgroundColor: bgColor }}
              >
                <p className="font-headline text-xl text-center" style={{ color: textColor }}>
                  "The Mustang is a true automotive icon, a symbol of freedom and power."
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
