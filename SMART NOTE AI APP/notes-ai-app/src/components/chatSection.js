import React, { useState } from 'react';
import { sendQueryToGemini } from '../api/geminiClient';

const ChatSection = () => {
    const [userInput, setUserInput] = useState('');
    const [responses, setResponses] = useState([]);

    const handleInputChange = (event) => {
        setUserInput(event.target.value);
    };

    const handleSubmit = async (event) => {
        event.preventDefault();
        if (!userInput.trim()) return;

        const response = await sendQueryToGemini(userInput);
        setResponses([...responses, { question: userInput, answer: response }]);
        setUserInput('');
    };

    return (
        <div className="chat-section">
            <div className="chat-window">
                {responses.map((item, index) => (
                    <div key={index} className="chat-message">
                        <strong>You:</strong> {item.question}
                        <br />
                        <strong>Gemini AI:</strong> {item.answer}
                    </div>
                ))}
            </div>
            <form onSubmit={handleSubmit}>
                <input
                    type="text"
                    value={userInput}
                    onChange={handleInputChange}
                    placeholder="Ask a question..."
                />
                <button type="submit">Send</button>
            </form>
        </div>
    );
};

export default ChatSection;