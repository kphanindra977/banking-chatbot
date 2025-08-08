// Common banking FAQs and answers
const faqData = {
    "account balance": "To check your account balance, log in to your online banking portal or use our mobile app. For assistance, type 'help'.",
    "branch timings": "Our branches are open from 9:00 AM to 4:00 PM, Monday to Friday. Some branches may have extended hours on Saturdays.",
    "loan interest rates": "Current loan interest rates vary by product. For personal loans, it's 10.5% p.a.; for home loans, it's 8.75% p.a. Please visit our website for detailed rates.",
    "open account": "You can open a new account online or by visiting your nearest branch. Required documents include ID proof, address proof, and a passport-size photo.",
    "credit card": "To apply for a credit card, visit our website or branch. Eligibility depends on your income and credit score.",
    "atm locations": "Find the nearest ATM using our ATM locator on the website or mobile app.",
    "net banking": "Register for net banking online or at your branch. For help, type 'net banking help'.",
    "customer care": "You can reach customer care at 1800-123-4567 or email support@bank.com."
};

function getBotResponse(input) {
    input = input.toLowerCase();
    for (const key in faqData) {
        if (input.includes(key)) {
            return faqData[key];
        }
    }
    return "Sorry, I couldn't find an answer to your question. Please contact customer care for further assistance.";
}

document.addEventListener('DOMContentLoaded', function() {
    const chatWindow = document.getElementById('chat-window');
    const chatForm = document.getElementById('chat-form');
    const userInput = document.getElementById('user-input');

    function appendMessage(sender, text) {
        const messageDiv = document.createElement('div');
        messageDiv.className = `message ${sender}`;
        const bubble = document.createElement('div');
        bubble.className = `bubble ${sender}`;
        bubble.textContent = text;
        messageDiv.appendChild(bubble);
        chatWindow.appendChild(messageDiv);
        chatWindow.scrollTop = chatWindow.scrollHeight;
    }

    chatForm.addEventListener('submit', function(e) {
        e.preventDefault();
        const userText = userInput.value.trim();
        if (!userText) return;
        appendMessage('user', userText);
        const botReply = getBotResponse(userText);
        setTimeout(() => appendMessage('bot', botReply), 400);
        userInput.value = '';
    });

    // Greet user on load
    appendMessage('bot', 'Hello! I am your Banking Helper Chatbot. How can I assist you today?');
});
