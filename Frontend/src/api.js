
export async function analyzeText(text) {
    try {
        const response = await fetch("/api/analyze", {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ text })
        }); 
        
        const responseText = await response.text();
        let data = {};
        if (responseText) {
            try {
                data = JSON.parse(responseText);
            } catch (parseError) {
                if (!response.ok) {
                    throw new Error(`Server returned HTTP ${response.status}: ${response.statusText || 'Error'}`);
                }
                throw new Error('Server returned an invalid JSON response format.');
            }
        }

        if (!response.ok) {
            throw new Error(data.error || 'An unexpected error occurred during multi-agent analysis.');
        }
        return data;

    } catch (error) {
        if (error.name === 'TypeError' && error.message.includes('fetch')) {
            throw new Error('Could not connect to backend server. Make sure the Node.js Express server is running on port 3000.');
        }
        throw error;
    }
}