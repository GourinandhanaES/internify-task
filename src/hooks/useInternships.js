import { useState, useEffect } from 'react';

// const BASE_URL = 'https://prod.internify.cloud/api/internships';
const BASE_URL = '/api/internships';

export function useInternships(streamId) {
    const [internships, setInternships] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    useEffect(() => {
        let cancelled = false;
        setLoading(true);
        setError(null);
        setInternships([]);

        let url = `${BASE_URL}?page=1&limit=10&sort=-createdAt`;

        if (streamId) {
            url += `&category=${streamId}`;
        }

        fetch(url)
            .then((res) => {
                if (!res.ok) throw new Error(`Failed to fetch internships (${res.status})`);
                return res.json();
            })
            .then((json) => {
                if (!cancelled) {
                    setInternships(json.data || []);
                    setLoading(false);
                }
            })
            .catch((err) => {
                if (!cancelled) {
                    setError(err.message);
                    setLoading(false);
                }
            });

        return () => { cancelled = true; };
    }, [streamId]);

    return { internships, loading, error };
}