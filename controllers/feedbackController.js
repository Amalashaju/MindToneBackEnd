const feedback = require('../model/feedbackModel');
const loadSentiments = require('../utils/sentimentLoader');
const stringSimilarity = require('string-similarity');

const sentimentsData = loadSentiments();

exports.addFeedbackController = async (req, res) => {
    const { rating, comments } = req.body;
    const email = req.payload;

    try {
        const existingFeedback = await feedback.findOne({ comments, userMail: email });
        if (existingFeedback) {
            return res.status(401).json('You have already submitted feedback');
        }

        // Find the best matching text from Excel
        const allTexts = sentimentsData.map(row => row.text.toLowerCase());
        const match = stringSimilarity.findBestMatch(comments.toLowerCase(), allTexts);

        const bestMatchIndex = match.bestMatchIndex;
        const detectedSentiment = sentimentsData[bestMatchIndex].Emotion || "neutral";

        // Save feedback
        const newFeedback = new feedback({
            rating,
            comments,
            sentiments: detectedSentiment,
            userMail: email
        });

        await newFeedback.save();
        res.status(200).json(newFeedback);

    } catch (error) {
        res.status(500).json(error);
    }
};
