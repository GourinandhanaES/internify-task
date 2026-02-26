import { useState, useEffect } from 'react';

// const API_URL = 'https://prod.internify.cloud/api/domains';
const API_URL = '/api/domains';

export function useDomains() {
    const [domains, setDomains] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        let cancelled = false;
        setLoading(true);
        setError(null);

        fetch(API_URL)
            .then((res) => {
                if (!res.ok) throw new Error(`Failed to fetch domains (${res.status})`);
                return res.json();
            })
            .then((json) => {
                if (!cancelled) {
                    const active = (json.data || []).filter((d) => d.isActive);
                    setDomains(active);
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
    }, []);

    return { domains, loading, error };
}
