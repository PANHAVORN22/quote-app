-- Create quotes table
CREATE TABLE quotes (
  id SERIAL PRIMARY KEY,
  text TEXT NOT NULL,
  author TEXT NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Insert the original quotes
INSERT INTO quotes (text, author) VALUES
('The only way to do great work is to love what you do.', 'Steve Jobs'),
('Innovation distinguishes between a leader and a follower.', 'Steve Jobs'),
('Life is what happens to you while you''re busy making other plans.', 'John Lennon'),
('The future belongs to those who believe in the beauty of their dreams.', 'Eleanor Roosevelt'),
('It is during our darkest moments that we must focus to see the light.', 'Aristotle'),
('Success is not final, failure is not fatal: it is the courage to continue that counts.', 'Winston Churchill'),
('The only impossible journey is the one you never begin.', 'Tony Robbins'),
('In the middle of difficulty lies opportunity.', 'Albert Einstein'),
('Believe you can and you''re halfway there.', 'Theodore Roosevelt'),
('The best time to plant a tree was 20 years ago. The second best time is now.', 'Chinese Proverb'),
('Your limitation—it''s only your imagination.', 'Unknown'),
('Push yourself, because no one else is going to do it for you.', 'Unknown'),
('Great things never come from comfort zones.', 'Unknown'),
('Dream it. Wish it. Do it.', 'Unknown'),
('Don''t wait for opportunity. Create it.', 'Unknown');
