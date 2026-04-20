export default async function handler(req, res) {
    if (req.method !== 'POST') {
        return res.status(405).json({ error: 'Method not allowed' });
    }

    const { file, type } = req.body;

    try {
        const formData = new FormData();
        formData.append('file', file);

        const endpoint = type === 'video' 
            ? 'http://localhost:5000/api/detect-video'
            : 'http://localhost:5000/api/detect-image';

        const response = await fetch(endpoint, {
            method: 'POST',
            body: formData,
        });

        const data = await response.json();
        return res.status(response.status).json(data);
    } catch (error) {
        return res.status(500).json({ error: error.message });
    }
}
