const questions = [

  
  {
    id: 1,
    question: "What does GST stand for?",
    options: ["General Sales Tax", "Goods and Services Tax", "Government Supply Tax", "Gross Sales Transfer"],
    answer: "Goods and Services Tax",
    category: "Commerce",
    difficulty: "Easy",
    explanation: "GST stands for Goods and Services Tax. It is a comprehensive indirect tax levied on manufacture, sale and consumption of goods and services in India, introduced in 2017."
  },
  {
    id: 2,
    question: "Which financial statement shows a company's revenues and expenses?",
    options: ["Balance Sheet", "Cash Flow Statement", "Income Statement", "Trial Balance"],
    answer: "Income Statement",
    category: "Commerce",
    difficulty: "Easy",
    explanation: "The Income Statement (also called Profit & Loss Account) shows revenues earned and expenses incurred during a specific period, resulting in net profit or loss."
  },
  {
    id: 3,
    question: "What does depreciation mean in accounting?",
    options: ["Increase in asset value", "Gradual reduction in asset value over time", "Tax paid on assets", "Transfer of asset ownership"],
    answer: "Gradual reduction in asset value over time",
    category: "Commerce",
    difficulty: "Easy",
    explanation: "Depreciation is the systematic allocation of the cost of a tangible asset over its useful life. It reflects wear and tear, age, or obsolescence of the asset."
  },
  {
    id: 4,
    question: "Which of these is a current asset?",
    options: ["Machinery", "Land", "Debtors", "Goodwill"],
    answer: "Debtors",
    category: "Commerce",
    difficulty: "Easy",
    explanation: "Debtors are current assets because they are amounts owed to the business that will be converted to cash within one year. Machinery and Land are fixed assets, Goodwill is an intangible asset."
  },
  {
    id: 5,
    question: "What is the current GST rate on essential food items in India?",
    options: ["5%", "12%", "0%", "18%"],
    answer: "0%",
    category: "Commerce",
    difficulty: "Easy",
    explanation: "Essential food items like fresh vegetables, milk, eggs, and cereals are exempt from GST (0% rate) to keep basic food affordable for all citizens."
  },
  {
    id: 6,
    question: "Which ratio measures a company's ability to pay short-term debts?",
    options: ["Debt-Equity Ratio", "Current Ratio", "Net Profit Ratio", "Return on Equity"],
    answer: "Current Ratio",
    category: "Commerce",
    difficulty: "Medium",
    explanation: "Current Ratio = Current Assets / Current Liabilities. A ratio of 2:1 is considered ideal. It measures a company's liquidity and ability to pay short-term obligations."
  },
  {
    id: 7,
    question: "What does EBITDA stand for?",
    options: ["Earnings Before Interest Tax Depreciation and Amortization", "Estimated Budget Including Tax Dividends and Assets", "Equity Balance In Total Debt Analysis", "Earnings Basis In Trade and Distribution Analysis"],
    answer: "Earnings Before Interest Tax Depreciation and Amortization",
    category: "Commerce",
    difficulty: "Medium",
    explanation: "EBITDA measures a company's core operational profitability before non-operating expenses. It is widely used to compare profitability between companies and industries."
  },
  {
    id: 8,
    question: "Which document records all daily financial transactions of a business?",
    options: ["Ledger", "Journal", "Balance Sheet", "Cash Book"],
    answer: "Journal",
    category: "Commerce",
    difficulty: "Easy",
    explanation: "A Journal is the book of original entry where all financial transactions are recorded chronologically (day by day) before being posted to the Ledger."
  },
  {
    id: 9,
    question: "What is working capital?",
    options: ["Total assets minus total liabilities", "Current assets minus current liabilities", "Fixed assets minus long term liabilities", "Gross profit minus operating expenses"],
    answer: "Current assets minus current liabilities",
    category: "Commerce",
    difficulty: "Medium",
    explanation: "Working Capital = Current Assets - Current Liabilities. It measures the short-term financial health and operational efficiency of a business."
  },
  {
    id: 10,
    question: "What is a Bull Market?",
    options: ["Market where prices are falling", "Market dominated by agriculture", "Market where prices are rising", "Government controlled market"],
    answer: "Market where prices are rising",
    category: "Commerce",
    difficulty: "Medium",
    explanation: "A Bull Market refers to a financial market condition where prices are rising or expected to rise. It reflects investor confidence and economic growth."
  },

  
  {
    id: 11,
    question: "Who is known as the Father of the Indian Constitution?",
    options: ["Mahatma Gandhi", "Jawaharlal Nehru", "B.R. Ambedkar", "Sardar Patel"],
    answer: "B.R. Ambedkar",
    category: "General Knowledge",
    difficulty: "Easy",
    explanation: "Dr. B.R. Ambedkar was the Chairman of the Drafting Committee of the Indian Constitution. He played a pivotal role in drafting and shaping the Constitution of India adopted in 1950."
  },
  {
    id: 12,
    question: "Which planet is known as the Red Planet?",
    options: ["Venus", "Jupiter", "Mars", "Saturn"],
    answer: "Mars",
    category: "General Knowledge",
    difficulty: "Easy",
    explanation: "Mars is called the Red Planet because its surface is covered with iron oxide (rust), giving it a reddish appearance visible even from Earth."
  },
  {
    id: 13,
    question: "What is the capital of Australia?",
    options: ["Sydney", "Melbourne", "Canberra", "Brisbane"],
    answer: "Canberra",
    category: "General Knowledge",
    difficulty: "Medium",
    explanation: "Canberra is the capital of Australia. Many people assume it is Sydney or Melbourne but Canberra was purpose-built as a compromise between the two rival cities and became the capital in 1913."
  },
  {
    id: 14,
    question: "How many bones are in the adult human body?",
    options: ["196", "206", "216", "226"],
    answer: "206",
    category: "General Knowledge",
    difficulty: "Medium",
    explanation: "An adult human body has 206 bones. Babies are born with around 270 to 300 bones, but many fuse together during childhood and adolescence."
  },
  {
    id: 15,
    question: "Who wrote the play Romeo and Juliet?",
    options: ["Charles Dickens", "William Shakespeare", "Jane Austen", "Mark Twain"],
    answer: "William Shakespeare",
    category: "General Knowledge",
    difficulty: "Easy",
    explanation: "Romeo and Juliet was written by William Shakespeare around 1594 to 1596. It is one of the most famous love tragedies in English literature."
  },
  {
    id: 16,
    question: "What is the largest ocean in the world?",
    options: ["Atlantic Ocean", "Indian Ocean", "Arctic Ocean", "Pacific Ocean"],
    answer: "Pacific Ocean",
    category: "General Knowledge",
    difficulty: "Easy",
    explanation: "The Pacific Ocean is the largest and deepest ocean, covering more than 30% of Earth's surface. It is larger than all of Earth's landmasses combined."
  },
  {
    id: 17,
    question: "Which gas do plants absorb during photosynthesis?",
    options: ["Oxygen", "Nitrogen", "Carbon Dioxide", "Hydrogen"],
    answer: "Carbon Dioxide",
    category: "General Knowledge",
    difficulty: "Easy",
    explanation: "During photosynthesis, plants absorb Carbon Dioxide (CO2) from the air and water from the soil, using sunlight to convert them into glucose and oxygen."
  },
  {
    id: 18,
    question: "Who invented the telephone?",
    options: ["Thomas Edison", "Alexander Graham Bell", "Nikola Tesla", "Albert Einstein"],
    answer: "Alexander Graham Bell",
    category: "General Knowledge",
    difficulty: "Easy",
    explanation: "Alexander Graham Bell is credited with inventing the telephone in 1876. He was awarded the first patent for the telephone on March 7, 1876."
  },
  {
    id: 19,
    question: "What is the smallest country in the world by area?",
    options: ["Monaco", "San Marino", "Vatican City", "Liechtenstein"],
    answer: "Vatican City",
    category: "General Knowledge",
    difficulty: "Medium",
    explanation: "Vatican City is the smallest country in the world by both area (0.44 sq km) and population. It is an independent city-state within Rome, Italy."
  },
  {
    id: 20,
    question: "Which element has the chemical symbol Au?",
    options: ["Silver", "Aluminum", "Gold", "Copper"],
    answer: "Gold",
    category: "General Knowledge",
    difficulty: "Medium",
    explanation: "Au is the chemical symbol for Gold, derived from the Latin word Aurum. Gold has atomic number 79 and is a precious metal used in jewelry and electronics."
  },

 
  {
    id: 21,
    question: "What is a synonym for the word 'Happy'?",
    options: ["Sad", "Joyful", "Angry", "Tired"],
    answer: "Joyful",
    category: "English",
    difficulty: "Easy",
    explanation: "A synonym is a word with the same or similar meaning. Joyful means feeling great happiness, which is the same meaning as Happy."
  },
  {
    id: 22,
    question: "Which of these is a proper noun?",
    options: ["City", "River", "Amazon", "Mountain"],
    answer: "Amazon",
    category: "English",
    difficulty: "Easy",
    explanation: "A proper noun is the specific name of a person, place, or thing and is always capitalized. Amazon is a proper noun as it refers to a specific river or company."
  },
  {
    id: 23,
    question: "What is the plural of 'Criterion'?",
    options: ["Criterions", "Criterias", "Criteria", "Criteriones"],
    answer: "Criteria",
    category: "English",
    difficulty: "Hard",
    explanation: "Criteria is the correct plural of Criterion. It comes from Greek and follows an irregular plural pattern. Many people incorrectly use Criterias which is not a word."
  },
  {
    id: 24,
    question: "Which sentence is grammatically correct?",
    options: ["She don't like coffee", "She doesn't likes coffee", "She doesn't like coffee", "She not like coffee"],
    answer: "She doesn't like coffee",
    category: "English",
    difficulty: "Easy",
    explanation: "With third person singular subjects (he, she, it), we use does not (doesn't) followed by the base form of the verb. So 'She doesn't like coffee' is correct."
  },
  {
    id: 25,
    question: "What literary device is used in 'The wind whispered through the trees'?",
    options: ["Simile", "Metaphor", "Personification", "Alliteration"],
    answer: "Personification",
    category: "English",
    difficulty: "Medium",
    explanation: "Personification is giving human qualities to non-human things. Here, wind is given the human ability to whisper, making it a personification."
  },
  {
    id: 26,
    question: "What is an antonym of 'Generous'?",
    options: ["Kind", "Stingy", "Brave", "Honest"],
    answer: "Stingy",
    category: "English",
    difficulty: "Easy",
    explanation: "An antonym is a word with the opposite meaning. Stingy means unwilling to give or spend, which is the opposite of Generous."
  },
  {
    id: 27,
    question: "Which tense is used in: 'She has completed her assignment'?",
    options: ["Simple Past", "Present Continuous", "Present Perfect", "Past Perfect"],
    answer: "Present Perfect",
    category: "English",
    difficulty: "Medium",
    explanation: "Present Perfect tense is formed with has/have + past participle. It describes an action completed at some point before now with relevance to the present."
  },
  {
    id: 28,
    question: "What is the meaning of the idiom 'Break the ice'?",
    options: ["To start a fight", "To do something dangerous", "To initiate conversation in an awkward situation", "To end a relationship"],
    answer: "To initiate conversation in an awkward situation",
    category: "English",
    difficulty: "Medium",
    explanation: "Break the ice means to do or say something to relieve tension or awkwardness in a social situation and get conversation or activity started."
  },
  {
    id: 29,
    question: "Which word is spelled correctly?",
    options: ["Accomodation", "Accommodation", "Acommodation", "Accomodattion"],
    answer: "Accommodation",
    category: "English",
    difficulty: "Medium",
    explanation: "Accommodation is the correct spelling with double c and double m. It is one of the most commonly misspelled words in English."
  },
  {
    id: 30,
    question: "What is a clause?",
    options: ["A type of punctuation", "A group of words with a subject and verb", "A word that describes a noun", "A connecting word"],
    answer: "A group of words with a subject and verb",
    category: "English",
    difficulty: "Hard",
    explanation: "A clause is a group of words that contains both a subject and a predicate (verb). It can be independent (complete sentence) or dependent (incomplete on its own)."
  },

  
  {
    id: 31,
    question: "Which is the longest river in the world?",
    options: ["Amazon", "Yangtze", "Mississippi", "Nile"],
    answer: "Nile",
    category: "Geography",
    difficulty: "Easy",
    explanation: "The Nile River in Africa is traditionally considered the longest river in the world at approximately 6,650 km. It flows through 11 countries including Egypt and Sudan."
  },
  {
    id: 32,
    question: "Which country has the largest population in the world?",
    options: ["USA", "India", "China", "Russia"],
    answer: "India",
    category: "Geography",
    difficulty: "Easy",
    explanation: "India surpassed China in 2023 to become the most populous country in the world with over 1.4 billion people according to UN estimates."
  },
  {
    id: 33,
    question: "Mount Everest is located in which mountain range?",
    options: ["Alps", "Andes", "Rockies", "Himalayas"],
    answer: "Himalayas",
    category: "Geography",
    difficulty: "Easy",
    explanation: "Mount Everest at 8,848.86 metres is the highest peak in the world and is located in the Himalayan mountain range on the border of Nepal and Tibet."
  },
  {
    id: 34,
    question: "Which is the largest desert in the world?",
    options: ["Sahara", "Arabian", "Gobi", "Antarctic"],
    answer: "Antarctic",
    category: "Geography",
    difficulty: "Hard",
    explanation: "The Antarctic Desert is the largest desert in the world at 14.2 million sq km. Many people think it is the Sahara but a desert is defined by low precipitation, not just heat."
  },
  {
    id: 35,
    question: "Which country has the most natural lakes?",
    options: ["USA", "Russia", "Canada", "Brazil"],
    answer: "Canada",
    category: "Geography",
    difficulty: "Hard",
    explanation: "Canada has more lakes than any other country in the world, containing about 60% of the world's lakes. It has over 3 million lakes covering nearly 9% of its land area."
  },
  {
    id: 36,
    question: "What is the capital of Japan?",
    options: ["Osaka", "Kyoto", "Hiroshima", "Tokyo"],
    answer: "Tokyo",
    category: "Geography",
    difficulty: "Easy",
    explanation: "Tokyo is the capital and most populous city of Japan. It became the capital in 1869 when Emperor Meiji moved there from Kyoto. It is also one of the world's largest cities."
  },
  {
    id: 37,
    question: "Which continent is the largest by area?",
    options: ["Africa", "North America", "Asia", "Europe"],
    answer: "Asia",
    category: "Geography",
    difficulty: "Easy",
    explanation: "Asia is the largest continent covering approximately 44.6 million square kilometres, which is about 30% of Earth's total land area and 8.7% of Earth's total surface area."
  },
  {
    id: 38,
    question: "The Strait of Malacca separates which two landmasses?",
    options: ["India and Sri Lanka", "Malay Peninsula and Sumatra", "Java and Bali", "Singapore and Indonesia"],
    answer: "Malay Peninsula and Sumatra",
    category: "Geography",
    difficulty: "Hard",
    explanation: "The Strait of Malacca is a narrow waterway between the Malay Peninsula and the Indonesian island of Sumatra. It is one of the most important shipping lanes in the world."
  },
  {
    id: 39,
    question: "Which Indian state has the longest coastline?",
    options: ["Kerala", "Tamil Nadu", "Andhra Pradesh", "Gujarat"],
    answer: "Gujarat",
    category: "Geography",
    difficulty: "Medium",
    explanation: "Gujarat has the longest coastline among all Indian states at approximately 1,600 km. This includes the mainland coast as well as the coasts of its islands."
  },
  {
    id: 40,
    question: "Which ocean lies between Africa and Australia?",
    options: ["Atlantic Ocean", "Pacific Ocean", "Arctic Ocean", "Indian Ocean"],
    answer: "Indian Ocean",
    category: "Geography",
    difficulty: "Easy",
    explanation: "The Indian Ocean lies between Africa to the west, Asia to the north, Australia to the east and Antarctica to the south. It is the third largest ocean in the world."
  },

  
  {
    id: 41,
    question: "What does CPU stand for?",
    options: ["Central Processing Unit", "Computer Personal Unit", "Central Program Utility", "Core Processing Unit"],
    answer: "Central Processing Unit",
    category: "Computer",
    difficulty: "Easy",
    explanation: "CPU stands for Central Processing Unit. It is the primary component of a computer that performs most of the processing and is often called the brain of the computer."
  },
  {
    id: 42,
    question: "Which language is known as the backbone of the web?",
    options: ["Python", "Java", "HTML", "C++"],
    answer: "HTML",
    category: "Computer",
    difficulty: "Easy",
    explanation: "HTML (HyperText Markup Language) is the standard markup language for creating web pages. It defines the structure and content of web pages and is the foundation of the web."
  },
  {
    id: 43,
    question: "What does RAM stand for?",
    options: ["Random Access Memory", "Read Access Memory", "Rapid Access Module", "Random Application Memory"],
    answer: "Random Access Memory",
    category: "Computer",
    difficulty: "Easy",
    explanation: "RAM stands for Random Access Memory. It is temporary memory that stores data currently being used by the CPU. More RAM generally means faster performance."
  },
  {
    id: 44,
    question: "Which of these is an example of an Operating System?",
    options: ["Google Chrome", "Microsoft Word", "Ubuntu", "Adobe Photoshop"],
    answer: "Ubuntu",
    category: "Computer",
    difficulty: "Easy",
    explanation: "Ubuntu is a Linux-based Operating System. An OS manages computer hardware and software resources. Other OS examples include Windows, macOS and Android."
  },
  {
    id: 45,
    question: "What does HTTP stand for?",
    options: ["HyperText Transfer Protocol", "High Tech Transfer Process", "HyperText Transmission Program", "Host Transfer Text Protocol"],
    answer: "HyperText Transfer Protocol",
    category: "Computer",
    difficulty: "Medium",
    explanation: "HTTP stands for HyperText Transfer Protocol. It is the foundation of data communication on the World Wide Web, defining how messages are formatted and transmitted."
  },
  {
    id: 46,
    question: "Which data structure works on the LIFO principle?",
    options: ["Queue", "Array", "Stack", "Linked List"],
    answer: "Stack",
    category: "Computer",
    difficulty: "Hard",
    explanation: "A Stack follows the Last In First Out (LIFO) principle — the last element added is the first to be removed. It is like a stack of plates. Queue follows FIFO (First In First Out)."
  },
  {
    id: 47,
    question: "What is the binary equivalent of the decimal number 10?",
    options: ["1010", "1100", "1001", "1110"],
    answer: "1010",
    category: "Computer",
    difficulty: "Medium",
    explanation: "To convert 10 to binary: 10 = 8+2 = 1010 in binary. Binary uses base 2 (only 0s and 1s). Each position represents a power of 2: 8,4,2,1."
  },
  {
    id: 48,
    question: "Which company developed the Python programming language?",
    options: ["Microsoft", "Google", "Guido van Rossum", "Apple"],
    answer: "Guido van Rossum",
    category: "Computer",
    difficulty: "Medium",
    explanation: "Python was created by Guido van Rossum and first released in 1991. He is a Dutch programmer who designed Python to be simple and readable, and was its Benevolent Dictator for Life."
  },
  {
    id: 49,
    question: "What does CSS stand for?",
    options: ["Computer Style Sheets", "Cascading Style Sheets", "Creative Style System", "Coded Style Syntax"],
    answer: "Cascading Style Sheets",
    category: "Computer",
    difficulty: "Easy",
    explanation: "CSS stands for Cascading Style Sheets. It is used to style and layout web pages — controlling colors, fonts, spacing and positioning of HTML elements."
  },
  {
    id: 50,
    question: "What is a Firewall in computing?",
    options: ["A device that speeds up internet", "A system that monitors and controls network traffic", "A type of computer virus", "A backup storage system"],
    answer: "A system that monitors and controls network traffic",
    category: "Computer",
    difficulty: "Medium",
    explanation: "A Firewall is a network security system that monitors and controls incoming and outgoing network traffic based on predetermined security rules. It acts as a barrier between trusted and untrusted networks."
  }

];

export default questions;