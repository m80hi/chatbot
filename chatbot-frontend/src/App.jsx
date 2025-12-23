import React, { useState, useEffect } from 'react';
import './App.css';

function App() {
    const [userInput, setUserInput] = useState('');
    const [chatLog, setChatLog] = useState([]);
    const [loading, setLoading] = useState(false);
    const [showHelp, setShowHelp] = useState(false);
    const [helpMessageTitle, setHelpMessageTitle] = useState('Help');
    const [helpMessage, setHelpMessage] = useState('');

    const handleSubmit = async (event) => {
        event.preventDefault();
        if (!userInput.trim()) return; // Don't send empty messages

        const userMessage = { type: 'user', text: userInput };
        const newChatLog = [...chatLog, userMessage];
        setChatLog(newChatLog);
        setUserInput('');
        setLoading(true);

        try {
            const response = await fetch('http://localhost:8000/chat', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ user_message: userInput }),
            });

            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }

            const data = await response.json();
            const botMessage = { type: 'bot', text: data.bot_response };

            // Update the chat log with the bot's response
            const finalChatLog = [...newChatLog, botMessage];
            setChatLog(finalChatLog);

            // Save the updated chat log to local storage for persistence
            localStorage.setItem('chatLog', JSON.stringify(finalChatLog));

        } catch (error) {
            console.error('Error fetching chat response:', error);
            const errorMessage = { type: 'error', text: 'Sorry, something went wrong. Please try again.' };
            setChatLog(prev => [...prev, errorMessage]);
        } finally {
            setLoading(false);
        }
    };

    const getHelpMessage = async () => {
    setShowHelp(true);
    setHelpMessage('');
    setLoading(true);
    try {
      const res = await fetch('https://jsonplaceholder.typicode.com/posts/1');
      const data = await res.json();
        setHelpMessageTitle(data.title);
        setHelpMessage(data.body);
    } catch (error) {
        console.error('Error fetching help message:', error);
        setHelpMessage('Error: Failed to load help message!');
    } finally {
        setLoading(false);
    }
  };

    return (
        <div className="App">
            <h1>AI Chatbot</h1>
            <button
                className="help-button"
                onClick={getHelpMessage}
                style={{position: 'absolute', top: 20, right: 20}}
            >
                Help
            </button>
            {showHelp && (
                <div className="help-popup">
                    <div className="help-popup-box">
                        <h2>{helpMessageTitle}</h2>
                        <p>
                            {loading
                                ? 'Loading help...'
                                : helpMessage || 'Click to load help message.'}
                        </p>
                        <button onClick={() => setShowHelp(false)}>Close</button>
                    </div>
                </div>
            )}
            <div className="chat-window">
            {chatLog.map((message, index) => (
                        <div key={index} className={`message ${message.type}`}>
                            {message.text}
                        </div>
                    ))}
                    {loading && <div className="message bot">Loading...</div>}
                </div>
                <form onSubmit={handleSubmit} className="chat-form">
                    <input
                        type="text"
                        value={userInput}
                        onChange={(e) => setUserInput(e.target.value)}
                        placeholder="Type your message..."
                        disabled={loading}
                    />
                    <button type="submit" disabled={loading}>Send</button>
                </form>
            </div>
            );
            }

            export default App;
