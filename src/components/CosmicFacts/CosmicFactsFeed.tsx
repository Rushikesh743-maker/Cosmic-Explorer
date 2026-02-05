import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { RefreshCw, Sparkles, Send, User } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { supabase } from "@/integrations/supabase/client";

interface CosmicFact {
  id: string;
  fact: string;
  submitted_by: string;
}

export function CosmicFactsFeed() {
  const [currentFact, setCurrentFact] = useState<CosmicFact | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [showSubmitForm, setShowSubmitForm] = useState(false);
  const [newFact, setNewFact] = useState("");
  const [submitterName, setSubmitterName] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { toast } = useToast();

  const fetchRandomFact = async () => {
    setIsLoading(true);
    try {
      // Get count of facts
      const { count } = await supabase
        .from("cosmic_facts")
        .select("*", { count: "exact", head: true });

      if (count && count > 0) {
        // Get random offset
        const randomOffset = Math.floor(Math.random() * count);
        const { data, error } = await supabase
          .from("cosmic_facts")
          .select("id, fact, submitted_by")
          .range(randomOffset, randomOffset)
          .single();

        if (error) throw error;
        setCurrentFact(data);
      }
    } catch (error) {
      console.error("Error fetching fact:", error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchRandomFact();
  }, []);

  const handleSubmitFact = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (newFact.trim().length < 20) {
      toast({
        title: "Fact too short",
        description: "Please enter a more detailed fact (at least 20 characters).",
        variant: "destructive",
      });
      return;
    }

    if (newFact.trim().length > 500) {
      toast({
        title: "Fact too long",
        description: "Please keep your fact under 500 characters.",
        variant: "destructive",
      });
      return;
    }

    setIsSubmitting(true);
    try {
      const { error } = await supabase.from("cosmic_facts").insert({
        fact: newFact.trim(),
        submitted_by: submitterName.trim() || "Anonymous",
        is_approved: true,
      });

      if (error) throw error;

      toast({
        title: "Fact submitted! 🚀",
        description: "Your cosmic knowledge has been added to the universe.",
      });

      setNewFact("");
      setSubmitterName("");
      setShowSubmitForm(false);
      fetchRandomFact();
    } catch (error) {
      console.error("Error submitting fact:", error);
      toast({
        title: "Submission failed",
        description: "Something went wrong. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="py-16 px-4">
      <div className="container mx-auto max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-8"
        >
          <h2 className="text-3xl md:text-4xl font-display font-bold text-glow mb-4">
            Cosmic Facts
          </h2>
          <p className="text-muted-foreground">
            Discover fascinating facts about our universe
          </p>
        </motion.div>

        {/* Fact Display Card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="glass rounded-3xl p-8 md:p-12 mb-8 relative overflow-hidden"
        >
          {/* Background glow */}
          <div className="absolute inset-0 bg-cosmic-glow opacity-10" />

          <div className="relative z-10">
            <div className="flex items-center gap-2 text-accent mb-6">
              <Sparkles className="h-5 w-5" />
              <span className="text-sm font-medium">Did you know?</span>
            </div>

            <AnimatePresence mode="wait">
              {isLoading ? (
                <motion.div
                  key="loading"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="h-24 flex items-center justify-center"
                >
                  <RefreshCw className="h-8 w-8 text-primary animate-spin" />
                </motion.div>
              ) : currentFact ? (
                <motion.div
                  key={currentFact.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                >
                  <p className="text-xl md:text-2xl text-foreground leading-relaxed mb-6">
                    "{currentFact.fact}"
                  </p>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <User className="h-4 w-4" />
                    <span>Submitted by {currentFact.submitted_by}</span>
                  </div>
                </motion.div>
              ) : (
                <p className="text-muted-foreground">No facts available yet.</p>
              )}
            </AnimatePresence>

            <div className="flex flex-wrap gap-4 mt-8">
              <Button
                onClick={fetchRandomFact}
                disabled={isLoading}
                className="glow-primary"
              >
                <RefreshCw className={`h-4 w-4 mr-2 ${isLoading ? "animate-spin" : ""}`} />
                New Fact
              </Button>
              <Button
                variant="outline"
                onClick={() => setShowSubmitForm(!showSubmitForm)}
              >
                <Send className="h-4 w-4 mr-2" />
                Submit a Fact
              </Button>
            </div>
          </div>
        </motion.div>

        {/* Submit Form */}
        <AnimatePresence>
          {showSubmitForm && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="overflow-hidden"
            >
              <form
                onSubmit={handleSubmitFact}
                className="glass rounded-2xl p-6 space-y-4"
              >
                <h3 className="text-lg font-semibold text-foreground mb-4">
                  Share Your Cosmic Knowledge
                </h3>
                <div>
                  <label className="text-sm text-muted-foreground block mb-2">
                    Your Name (optional)
                  </label>
                  <Input
                    value={submitterName}
                    onChange={(e) => setSubmitterName(e.target.value)}
                    placeholder="Anonymous"
                    maxLength={50}
                    className="bg-muted/50"
                  />
                </div>
                <div>
                  <label className="text-sm text-muted-foreground block mb-2">
                    Your Space Fact
                  </label>
                  <Textarea
                    value={newFact}
                    onChange={(e) => setNewFact(e.target.value)}
                    placeholder="Share an amazing fact about space, stars, planets, or the universe..."
                    rows={4}
                    maxLength={500}
                    className="bg-muted/50 resize-none"
                    required
                  />
                  <p className="text-xs text-muted-foreground mt-1 text-right">
                    {newFact.length}/500 characters
                  </p>
                </div>
                <div className="flex gap-4">
                  <Button type="submit" disabled={isSubmitting}>
                    {isSubmitting ? (
                      <>
                        <RefreshCw className="h-4 w-4 mr-2 animate-spin" />
                        Submitting...
                      </>
                    ) : (
                      <>
                        <Send className="h-4 w-4 mr-2" />
                        Submit Fact
                      </>
                    )}
                  </Button>
                  <Button
                    type="button"
                    variant="ghost"
                    onClick={() => setShowSubmitForm(false)}
                  >
                    Cancel
                  </Button>
                </div>
              </form>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
