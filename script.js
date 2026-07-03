// קרוז - AI עוזר חכם
class Kruz {
    constructor() {
        this.currentTab = 'chat';
        this.init();
    }

    init() {
        // הפעלת Enter בצ'אט
        document.getElementById('chat-input').addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                this.sendMessage();
            }
        });

        // הפעלת Enter בתמונות
        document.getElementById('image-prompt').addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                this.generateImage();
            }
        });
    }

    switchTab(tab) {
        // הסתרת כל הפאנלים
        document.getElementById('chat-panel').classList.add('hidden');
        document.getElementById('image-panel').classList.add('hidden');
        document.getElementById('video-panel').classList.add('hidden');

        // הסרת אקטיב מכל הטאבים
        document.getElementById('chat-tab').className = 'px-6 py-3 font-semibold text-gray-600 hover:text-blue-600';
        document.getElementById('image-tab').className = 'px-6 py-3 font-semibold text-gray-600 hover:text-blue-600';
        document.getElementById('video-tab').className = 'px-6 py-3 font-semibold text-gray-600 hover:text-blue-600';

        // הצגת הפאנל הנבחר
        document.getElementById(tab + '-panel').classList.remove('hidden');
        document.getElementById(tab + '-tab').className = 'px-6 py-3 font-semibold text-blue-600 border-b-2 border-blue-600';

        this.currentTab = tab;
    }

    async sendMessage() {
        const input = document.getElementById('chat-input');
        const message = input.value.trim();

        if (!message) return;

        // הוספת הודעת המשתמש
        this.addMessage('אתה', message, 'bg-blue-100');
        input.value = '';

        // הוספת הודעת טעינה
        const loadingId = 'loading-' + Date.now();
        this.addMessage('קרוז', 'מחשב תשובה...', 'bg-gray-100 loading', loadingId);

        try {
            // כאן נחבר ל-API אמיתי
            const response = await this.getChatResponse(message);

            // הסרת הודעת הטעינה
            document.getElementById(loadingId).remove();

            // הוספת התשובה
            this.addMessage('קרוז', response, 'bg-green-100');
        } catch (error) {
            document.getElementById(loadingId).remove();
            this.addMessage('קרוז', 'סליחה, יש לי בעיה טכנית. נסה שוב!', 'bg-red-100');
        }
    }

    async getChatResponse(message) {
        // סימולציה של AI response - כאן נחבר ל-Gemini
        const responses = [
            'זה נושא מעניין! בואו נחקור את זה יחד 🤔',
            'אני כאן לעזור! איך אני יכול להמשיך לסייע?',
            'שאלה מצוינת! יש לי כמה רעיונות...',
            'בואו נפתור את זה יחד! 💪',
            'זה פרויקט מרתק שאנחנו בונים! 🚀'
        ];

        // המתנה קצרה לסימולציה
        await new Promise(resolve => setTimeout(resolve, 1000 + Math.random() * 2000));

        return responses[Math.floor(Math.random() * responses.length)];
    }

    addMessage(sender, text, className, id = null) {
        const container = document.getElementById('chat-messages');
        const messageDiv = document.createElement('div');

        messageDiv.className = `message ${className} p-3 rounded-lg mb-3`;
        if (id) messageDiv.id = id;

        messageDiv.innerHTML = `<strong>${sender}:</strong> ${text}`;
        container.appendChild(messageDiv);
        container.scrollTop = container.scrollHeight;
    }

    async generateImage() {
        const prompt = document.getElementById('image-prompt').value.trim();
        if (!prompt) {
            alert('אנא תאר מה אתה רוצה שאיצור');
            return;
        }

        const btn = document.getElementById('image-btn');
        const originalText = btn.textContent;

        btn.textContent = '🔄 יוצר תמונה...';
        btn.disabled = true;

        try {
            // כאן נחבר ל-Gemini Image API
            const imageUrl = await this.callImageAPI(prompt);

            const resultDiv = document.getElementById('image-result');
            const img = document.getElementById('generated-image');

            img.src = imageUrl;
            resultDiv.classList.remove('hidden');

            btn.textContent = '✅ תמונה נוצרה!';
            setTimeout(() => {
                btn.textContent = originalText;
                btn.disabled = false;
            }, 2000);

        } catch (error) {
            alert('שגיאה ביצירת התמונה. נסה שוב!');
            btn.textContent = originalText;
            btn.disabled = false;
        }
    }

    async callImageAPI(prompt) {
        // סימולציה - כאן נחבר ל-API אמיתי
        await new Promise(resolve => setTimeout(resolve, 3000));

        // תמונת דמו
        return `https://picsum.photos/500/500?random=${Math.floor(Math.random() * 1000)}`;
    }

    async generateVideo() {
        const prompt = document.getElementById('video-prompt').value.trim();
        if (!prompt) {
            alert('אנא תאר את הסרטון שאתה רוצה ליצור');
            return;
        }

        const duration = document.getElementById('video-duration').value;
        const format = document.getElementById('video-format').value;
        const btn = document.getElementById('video-btn');
        const originalText = btn.textContent;

        btn.textContent = '🔄 יוצר סרטון...';
        btn.disabled = true;

        try {
            // כאן נחבר ל-Veo API
            const videoUrl = await this.callVideoAPI(prompt, duration, format);

            const resultDiv = document.getElementById('video-result');
            const video = document.getElementById('generated-video');

            video.src = videoUrl;
            resultDiv.classList.remove('hidden');

            btn.textContent = '✅ סרטון נוצר!';
            setTimeout(() => {
                btn.textContent = originalText;
                btn.disabled = false;
            }, 2000);

        } catch (error) {
            alert('שגיאה ביצירת הסרטון. נסה שוב!');
            btn.textContent = originalText;
            btn.disabled = false;
        }
    }

    async callVideoAPI(prompt, duration, format) {
        // סימולציה - כאן נחבר ל-Veo API
        await new Promise(resolve => setTimeout(resolve, 5000));

        // סרטון דמו
        return 'https://www.w3schools.com/html/mov_bbb.mp4';
    }
}

// פונקציות גלובליות
function switchTab(tab) {
    window.kruz.switchTab(tab);
}

function sendMessage() {
    window.kruz.sendMessage();
}

function generateImage() {
    window.kruz.generateImage();
}

function generateVideo() {
    window.kruz.generateVideo();
}

// הפעלת האפליקציה
document.addEventListener('DOMContentLoaded', () => {
    window.kruz = new Kruz();
});