-- Create cosmic_facts table for user-submitted space facts
CREATE TABLE public.cosmic_facts (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  fact TEXT NOT NULL,
  submitted_by TEXT DEFAULT 'Anonymous',
  is_approved BOOLEAN DEFAULT true,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Enable Row Level Security
ALTER TABLE public.cosmic_facts ENABLE ROW LEVEL SECURITY;

-- Allow anyone to read approved facts (public educational content)
CREATE POLICY "Anyone can view approved facts" 
ON public.cosmic_facts 
FOR SELECT 
USING (is_approved = true);

-- Allow anyone to submit facts (no auth required per user request)
CREATE POLICY "Anyone can submit facts" 
ON public.cosmic_facts 
FOR INSERT 
WITH CHECK (true);

-- Insert some initial cosmic facts
INSERT INTO public.cosmic_facts (fact, submitted_by, is_approved) VALUES
('A day on Venus is longer than a year on Venus. Venus takes 243 Earth days to rotate once, but only 225 Earth days to orbit the Sun.', 'CosmoHub', true),
('Neutron stars are so dense that a teaspoon of their material would weigh about 6 billion tons on Earth.', 'CosmoHub', true),
('The largest known star, UY Scuti, has a radius about 1,700 times larger than the Sun.', 'CosmoHub', true),
('Saturn would float if you could find a bathtub big enough, as its density is less than water.', 'CosmoHub', true),
('There are more stars in the universe than grains of sand on all of Earth''s beaches.', 'CosmoHub', true),
('The Great Red Spot on Jupiter is a storm that has been raging for at least 400 years.', 'CosmoHub', true),
('Light from the Sun takes about 8 minutes and 20 seconds to reach Earth.', 'CosmoHub', true),
('The footprints left by Apollo astronauts on the Moon will likely remain for millions of years due to lack of wind.', 'CosmoHub', true),
('A black hole''s gravitational pull is so strong that not even light can escape from it.', 'CosmoHub', true),
('The Milky Way and Andromeda galaxies are on a collision course and will merge in about 4.5 billion years.', 'CosmoHub', true);