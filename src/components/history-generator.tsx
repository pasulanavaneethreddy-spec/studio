'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { getHistoryAction } from '@/app/actions';
import { Loader2 } from 'lucide-react';
import { useToast } from "@/hooks/use-toast"

const formSchema = z.object({
  model: z.string().min(2, {
    message: "Model must be at least 2 characters.",
  }),
});

export function HistoryGenerator() {
  const [history, setHistory] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      model: "1965 GT",
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsLoading(true);
    setHistory(null);

    const result = await getHistoryAction(values);

    if (result.success) {
      setHistory(result.history);
    } else {
      toast({
        variant: "destructive",
        title: "Error Generating History",
        description: result.error,
      });
    }
    setIsLoading(false);
  }

  return (
    <section className="py-12 md:py-20">
      <div className="container mx-auto px-4 md:px-6">
        <Card className="max-w-3xl mx-auto shadow-lg">
          <CardHeader>
            <CardTitle className="font-headline text-3xl text-primary">Mustang History on Demand</CardTitle>
            <CardDescription>
              Enter a Mustang model (e.g., "1969 Boss 429", "2024 Dark Horse") to generate its history using AI.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                <FormField
                  control={form.control}
                  name="model"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Mustang Model</FormLabel>
                      <FormControl>
                        <Input placeholder="e.g., 1965 GT" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <Button type="submit" disabled={isLoading} className="bg-accent hover:bg-accent/90 text-accent-foreground">
                  {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                  Generate History
                </Button>
              </form>
            </Form>
            
            {isLoading && (
              <div className="mt-6 flex flex-col items-center justify-center gap-2 text-muted-foreground">
                <Loader2 className="h-8 w-8 animate-spin text-primary" />
                <p>Generating history...</p>
              </div>
            )}
            
            {history && (
              <div className="mt-6">
                <h3 className="font-headline text-2xl text-primary mb-4">Generated History</h3>
                <div className="p-4 bg-muted rounded-lg border">
                  <p className="text-foreground whitespace-pre-wrap leading-relaxed">{history}</p>
                </div>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
