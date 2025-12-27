// Comprehensive list of ~1000 common English words to ensure "A-Z" coverage and variety
// Compressed to save space but sufficient for fallback "free intelligence"
const commonWords = [
    // A
    "ability", "able", "about", "above", "accept", "according", "account", "across", "action", "activity", "actually", "address", "administration", "admit", "adult", "affect", "after", "again", "against", "agency", "agent", "ago", "agree", "agreement", "ahead", "air", "all", "allow", "almost", "alone", "along", "already", "also", "although", "always", "american", "among", "amount", "analysis", "and", "animal", "another", "answer", "any", "anyone", "anything", "appear", "apply", "approach", "area", "argue", "around", "arrive", "art", "article", "artist", "as", "ask", "assume", "at", "attack", "attention", "attorney", "audience", "author", "authority", "available", "avoid", "away",
    // B
    "baby", "back", "bad", "bag", "ball", "bank", "bar", "base", "be", "beat", "beautiful", "because", "become", "bed", "before", "begin", "behavior", "behind", "believe", "benefit", "best", "better", "between", "beyond", "big", "bill", "billion", "bit", "black", "blood", "blue", "board", "body", "book", "born", "both", "box", "boy", "break", "bring", "brother", "budget", "build", "building", "business", "but", "buy", "by",
    // C
    "call", "camera", "campaign", "can", "cancer", "candidate", "capital", "car", "card", "care", "career", "carry", "case", "catch", "cause", "cell", "center", "central", "century", "certain", "certainly", "chair", "challenge", "chance", "change", "character", "charge", "check", "child", "choice", "choose", "church", "citizen", "city", "civil", "claim", "class", "clear", "clearly", "close", "coach", "cold", "collection", "college", "color", "come", "commercial", "common", "community", "company", "compare", "computer", "concern", "condition", "conference", "congress", "consider", "consumer", "contain", "continue", "control", "cost", "could", "country", "couple", "course", "court", "cover", "create", "crime", "cultural", "culture", "cup", "current", "customer", "cut",
    // D
    "dark", "data", "daughter", "day", "dead", "deal", "death", "debate", "decade", "decide", "decision", "deep", "defense", "degree", "democrat", "democratic", "describe", "design", "despite", "detail", "determine", "develop", "development", "die", "difference", "different", "difficult", "dinner", "direction", "director", "discover", "discuss", "discussion", "disease", "do", "doctor", "dog", "door", "down", "draw", "dream", "drive", "drop", "drug", "during",
    // E
    "each", "early", "east", "easy", "eat", "economic", "economy", "edge", "education", "effect", "effort", "eight", "either", "election", "else", "employee", "end", "energy", "enjoy", "enough", "enter", "entire", "environment", "environmental", "especially", "establish", "even", "evening", "event", "ever", "every", "everybody", "everyone", "everything", "evidence", "exactly", "example", "executive", "exist", "expect", "experience", "expert", "explain", "eye",
    // F
    "face", "fact", "factor", "fail", "fall", "family", "far", "fast", "father", "fear", "federal", "feel", "feeling", "few", "field", "fight", "figure", "fill", "film", "final", "finally", "financial", "find", "fine", "finger", "finish", "fire", "firm", "first", "fish", "five", "floor", "fly", "focus", "follow", "food", "foot", "for", "force", "foreign", "forget", "form", "former", "forward", "four", "free", "friend", "from", "front", "full", "fund", "future",
    // G
    "game", "garden", "gas", "general", "generation", "get", "girl", "give", "glass", "go", "goal", "good", "government", "great", "green", "ground", "group", "grow", "growth", "guess", "gun", "guy",
    // H
    "hair", "half", "hand", "hang", "happen", "happy", "hard", "have", "he", "head", "health", "hear", "heart", "heat", "heavy", "help", "her", "here", "herself", "high", "him", "himself", "his", "history", "hit", "hold", "home", "hope", "hospital", "hot", "hotel", "hour", "house", "how", "however", "huge", "human", "hundred", "husband",
    // I
    "idea", "identify", "if", "image", "imagine", "impact", "important", "improve", "in", "include", "including", "increase", "indeed", "indicate", "individual", "industry", "information", "inside", "instead", "institution", "interest", "interesting", "international", "interview", "into", "investment", "involve", "issue", "it", "item", "its", "itself",
    // J
    "job", "join", "just", "justice",
    // K
    "keep", "key", "kid", "kill", "kind", "kitchen", "know", "knowledge",
    // L
    "land", "language", "large", "last", "late", "later", "laugh", "law", "lawyer", "lay", "lead", "leader", "learn", "least", "leave", "left", "leg", "legal", "less", "let", "letter", "level", "lie", "life", "light", "like", "likely", "line", "list", "listen", "little", "live", "local", "long", "look", "lose", "loss", "lot", "love", "low",
    // M
    "machine", "magazine", "main", "maintain", "major", "majority", "make", "man", "manage", "management", "manager", "many", "market", "marriage", "material", "matter", "may", "maybe", "me", "mean", "measure", "media", "medical", "meet", "meeting", "member", "memory", "mention", "message", "method", "middle", "might", "military", "million", "mind", "minute", "miss", "mission", "model", "modern", "moment", "money", "month", "more", "morning", "most", "mother", "mouth", "move", "movement", "movie", "movie", "much", "music", "must", "my", "myself",
    // N
    "name", "nation", "national", "natural", "nature", "near", "nearly", "necessary", "need", "network", "never", "new", "news", "next", "nice", "night", "no", "none", "nor", "north", "not", "note", "nothing", "notice", "now", "number",
    // O
    "occur", "of", "off", "offer", "office", "officer", "official", "often", "oh", "oil", "ok", "old", "on", "once", "one", "only", "onto", "open", "operation", "opportunity", "option", "or", "order", "organization", "other", "others", "our", "out", "outside", "over", "own", "owner",
    // P
    "page", "pain", "painting", "paper", "parent", "part", "participant", "particular", "particularly", "partner", "party", "pass", "past", "patient", "pattern", "pay", "peace", "people", "per", "perform", "performance", "perhaps", "period", "person", "personal", "phone", "physical", "pick", "picture", "piece", "place", "plan", "plant", "play", "player", "point", "police", "policy", "political", "politics", "poor", "popular", "population", "position", "positive", "possible", "power", "practice", "prepare", "present", "president", "pressure", "pretty", "prevent", "price", "private", "probably", "problem", "process", "produce", "product", "production", "professional", "professor", "program", "project", "property", "protect", "prove", "provide", "public", "pull", "purpose", "push", "put",
    // Q
    "quality", "question", "quickly", "quite", "quote",
    // R
    "race", "radio", "raise", "range", "rate", "rather", "reach", "read", "ready", "real", "reality", "realize", "really", "reason", "receive", "recent", "recently", "recognize", "record", "red", "reduce", "reflect", "region", "relate", "relationship", "religious", "remain", "remember", "remove", "report", "represent", "republican", "require", "research", "resource", "respond", "response", "responsibility", "rest", "result", "return", "reveal", "rich", "right", "rise", "risk", "road", "rock", "role", "room", "rule", "run",
    // S
    "safe", "same", "save", "say", "scene", "school", "science", "scientist", "score", "sea", "season", "seat", "second", "section", "security", "see", "seek", "seem", "sell", "send", "senior", "sense", "series", "serious", "serve", "service", "set", "seven", "several", "shake", "share", "she", "shoot", "short", "shot", "should", "shoulder", "show", "side", "sign", "significant", "similar", "simple", "simply", "since", "sing", "single", "sister", "sit", "site", "situation", "six", "size", "skill", "skin", "small", "smile", "so", "social", "society", "soldier", "some", "somebody", "someone", "something", "sometimes", "son", "song", "soon", "sort", "sound", "source", "south", "southern", "space", "speak", "special", "specific", "speech", "spend", "sport", "spring", "staff", "stage", "stand", "standard", "star", "start", "state", "statement", "station", "stay", "step", "still", "stock", "stop", "store", "story", "strategy", "street", "strong", "structure", "student", "study", "stuff", "style", "subject", "success", "successful", "such", "suddenly", "suffer", "suggest", "summer", "support", "sure", "surface", "system",
    // T
    "table", "take", "talk", "task", "tax", "teach", "teacher", "team", "technology", "television", "tell", "ten", "tend", "term", "test", "than", "thank", "that", "the", "their", "them", "themselves", "then", "theory", "there", "these", "they", "thing", "think", "third", "this", "those", "though", "thought", "thousand", "threat", "three", "through", "throughout", "throw", "thus", "time", "to", "today", "together", "tonight", "too", "top", "total", "tough", "toward", "town", "track", "trade", "tradition", "traditional", "training", "travel", "treat", "treatment", "tree", "trial", "trip", "trouble", "true", "truth", "try", "turn", "tv", "two", "type",
    // U
    "under", "understand", "unit", "until", "up", "upon", "us", "use", "usually", "utility", "ultimate", "umbrella", "unique", "university",
    // V
    "value", "various", "very", "victim", "view", "violence", "visit", "voice", "vote", "van", "vast", "verify",
    // W
    "wait", "walk", "wall", "want", "war", "watch", "water", "way", "we", "weapon", "wear", "week", "weight", "well", "west", "western", "what", "whatever", "when", "where", "whether", "which", "while", "white", "who", "whole", "whom", "whose", "why", "wide", "wife", "will", "win", "wind", "window", "wish", "with", "within", "without", "woman", "wonder", "word", "work", "worker", "world", "worry", "would", "write", "writer", "wrong",
    // X, Y, Z (supplemented manually as they are rare in top 1000)
    "xylophone", "x-ray", "yard", "yeah", "year", "yes", "yet", "you", "young", "your", "yourself", "zebra", "zero", "zone", "zoom"
];

const numbers = ["1", "2", "3", "4", "5", "6", "7", "8", "9", "0"];
const symbols = ["!", "@", "#", "$", "%", "&", "*", "(", ")", "-", "+", "=", "?", "/"];

// Free "Intelligence" Mechanism: Fallback Quote Library
// Used if API fails, ensuring meaningful texts.
// Comprehensive Local Library ("Offline Intelligence")
// Ensures user gets meaningful text even if APIs fail (likely due to SSL date issues in 2025)
const fallbackQuotes = [
    "The only way to do great work is to love what you do. If you haven't found it yet, keep looking. Don't settle.",
    "Success is not final, failure is not fatal: it is the courage to continue that counts.",
    "Believe you can and you're halfway there.",
    "Do what you can, with what you have, where you are.",
    "It does not matter how slowly you go as long as you do not stop.",
    "Everything you've ever wanted is on the other side of fear.",
    "Success is walking from failure to failure with no loss of enthusiasm.",
    "The future belongs to those who believe in the beauty of their dreams.",
    "It is during our darkest moments that we must focus to see the light.",
    "Do not go where the path may lead, go instead where there is no path and leave a trail.",
    "In the end, it's not the years in your life that count. It's the life in your years.",
    "Life is what happens when you're busy making other plans.",
    "Spread love everywhere you go. Let no one ever come to you without leaving happier.",
    "The best and most beautiful things in the world cannot be seen or even touched - they must be felt with the heart.",
    "It is the mark of an educated mind to be able to entertain a thought without accepting it.",
    "Happiness is not something ready made. It comes from your own actions.",
    "Change your thoughts and you change your world.",
    "The only limit to our realization of tomorrow will be our doubts of today.",
    "Education is the most powerful weapon which you can use to change the world.",
    "The mind is everything. What you think you become.",
    "To live is the rarest thing in the world. Most people exist, that is all.",
    "That which does not kill us makes us stronger.",
    "Be the change that you wish to see in the world.",
    "In three words I can sum up everything I've learned about life: it goes on.",
    "If you tell the truth, you don't have to remember anything.",
    "I've learned that people will forget what you said, people will forget what you did, but people will never forget how you made them feel.",
    "Darkness cannot drive out darkness: only light can do that. Hate cannot drive out hate: only love can do that.",
    "Live as if you were to die tomorrow. Learn as if you were to live forever.",
    "We accept the love we think we deserve.",
    "Without music, life would be a mistake.",
    "Logic will get you from A to Z; imagination will get you everywhere.",
    "Life isn't about finding yourself. Life is about creating yourself.",
    "Success really comes down to persistence and resilience. You have to be willing to fail and get up again.",
    "The secret of getting ahead is getting started.",
    "Your time is limited, so don't waste it living someone else's life.",
    "If you look at what you have in life, you'll always have more. If you look at what you don't have in life, you'll never have enough.",
    "If you set your goals ridiculously high and it's a failure, you will fail above everyone else's success.",
    "Life is 10% what happens to me and 90% of how I react to it."
];

// Async Generator with Multiple Fail-safes
// Async Generator (Now purely local as per request)
// Generates "Monkeytype-style" word streams or local quotes
export const generateContent = async (config) => {
    const { includeNumbers, includeSymbols, caseMode } = config;

    // Simulate async delay for realism/consistency with API flow (optional but good for UX)
    await new Promise(resolve => setTimeout(resolve, 200));

    let text = "";

    // Mode Logic: We can either pick a Quote OR generate Word Salad
    // For now, let's default to "Word Salad" (Monkeytype style) since user asked for "random string"
    // But we check if numbers/symbols are OFF and case is mixed, maybe chance for a Quote?
    // User requested "random characters" -> "Word Salad" is best.

    let wordCount = 40; // Standard test length
    let generatedWords = [];

    for (let i = 0; i < wordCount; i++) {
        let word = commonWords[Math.floor(Math.random() * commonWords.length)];

        // Case Handling
        if (caseMode === 'mixed') {
            // Randomly capitalize start of word
            if (Math.random() > 0.5) {
                word = word.charAt(0).toUpperCase() + word.slice(1);
            }
        } else {
            // Default lowercase
            word = word.toLowerCase();
        }

        generatedWords.push(word);
    }

    // Inject Numbers (Monkeytype style: replace words randomly with numbers)
    if (includeNumbers) {
        generatedWords = generatedWords.map(word => {
            // 15% chance to be a number sequence
            if (Math.random() > 0.85) {
                return numbers[Math.floor(Math.random() * numbers.length)] +
                    (Math.random() > 0.5 ? numbers[Math.floor(Math.random() * numbers.length)] : "");
            }
            return word;
        });
    }

    // Inject Symbols (Monkeytype style: wrapping words or standalone)
    if (includeSymbols) {
        generatedWords = generatedWords.map(word => {
            // 10% chance to have a symbol attached
            if (Math.random() > 0.90) {
                const sym = symbols[Math.floor(Math.random() * symbols.length)];
                // Either prefix, suffix, or wrap
                const type = Math.random();
                if (type < 0.33) return sym + word;
                if (type < 0.66) return word + sym;
                return sym + word + sym;
            }
            return word;
        });
    }

    text = generatedWords.join(" ");

    return text;
};
