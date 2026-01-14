/* Quiz data for Jewelry Recommendation Quiz
   Each question includes options with a 'tag' used later for scoring/recommendations.
*/
window.QUIZ_DATA = [
  {
    id: 1,
    question: 'Which metal finish do you prefer?',
    options: [
      { id: 'a', text: 'Yellow Gold', tag: 'classic' },
      { id: 'b', text: 'White Gold / Silver', tag: 'modern' },
      { id: 'c', text: 'Rose Gold', tag: 'romantic' },
      { id: 'd', text: 'Mixed Metals', tag: 'eclectic' }
    ]
  },
  {
    id: 2,
    question: 'What jewelry type do you wear most?',
    options: [
      { id: 'a', text: 'Earrings', tag: 'earrings' },
      { id: 'b', text: 'Necklaces', tag: 'necklaces' },
      { id: 'c', text: 'Rings', tag: 'rings' },
      { id: 'd', text: 'Bracelets', tag: 'bracelets' }
    ]
  },
  {
    id: 3,
    question: 'Do you prefer minimalist or statement pieces?',
    options: [
      { id: 'a', text: 'Minimalist', tag: 'minimal' },
      { id: 'b', text: 'Statement', tag: 'statement' },
      { id: 'c', text: 'A bit of both', tag: 'balanced' },
      { id: 'd', text: 'I follow trends', tag: 'trendy' }
    ]
  },
  {
    id: 4,
    question: 'Which gemstone colors appeal to you?',
    options: [
      { id: 'a', text: 'Clear / Diamond-like', tag: 'neutral' },
      { id: 'b', text: 'Blue / Sapphire', tag: 'cool' },
      { id: 'c', text: 'Green / Emerald', tag: 'earthy' },
      { id: 'd', text: 'Warm / Ruby-like', tag: 'warm' }
    ]
  },
  {
    id: 5,
    question: 'What is your budget range?',
    options: [
      { id: 'a', text: 'Under $100', tag: 'budget' },
      { id: 'b', text: '$100 - $500', tag: 'mid' },
      { id: 'c', text: '$500 - $2000', tag: 'premium' },
      { id: 'd', text: '$2000+', tag: 'luxury' }
    ]
  }
];
