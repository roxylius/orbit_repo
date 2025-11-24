"use client";

import { useState, useEffect } from 'react';

export interface ScholarshipAPIResponse {
    data: ScholarshipData;
    status: string;
}

export interface ScholarshipData {
    id: number;
    name: string;
    description_text: string;
    amount_low: number;
    amount_high: number;
    academic_level_flags: string[];
    award_type: string[];
    application_requirements: string[];
    institution_level_flags: string[];
    categories: string[];
    categories_expanded: {
        code: string;
        description: string;
        label: string;
    }[];
    demographic_flags: {
        disability: boolean;
        first_gen: boolean;
        lgbtq: boolean;
        merit_based: boolean;
        military: boolean;
        minorities: boolean;
        need_based: boolean;
        single_parent: boolean;
    };
    eligibility_fields: {
        citizenship: string;
        essay_required: boolean;
        financial_need: boolean;
        gpa_required: boolean;
        sat_required: boolean;
        act_required: boolean;
        states: string[];
    };
    restrictions: {
        age_from: number | null;
        age_to: number | null;
        counties: string[];
        gender: string;
        institutions: string[];
    };
    contact: {
        application_email: string;
        application_online_url: string;
        program_url: string;
        sponsor_url: string;
    };
    sponsor: {
        name: string;
        description: string;
        year_last_surveyed: number;
    };
    sponsor_text: string;
    military_flags: string[];
}

/**
 * Hook to fetch scholarship data from API
 * @param id - Scholarship ID to fetch
 */
export function useScholarshipAPI(id: string) {
    const [data, setData] = useState<ScholarshipData | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<Error | null>(null);

    useEffect(() => {
        const fetchData = async () => {
            try {
                setLoading(true);
                setError(null);

                const response = await fetch(
                    `https://scholarship-matcher-695909452225.us-east1.run.app/api/scholarship?id=${id}`
                );

                if (!response.ok) {
                    throw new Error(`HTTP error! status: ${response.status}`);
                }

                const result: ScholarshipAPIResponse = await response.json();

                if (result.status === 'success' && result.data) {
                    setData(result.data);
                } else {
                    throw new Error('Invalid API response');
                }
            } catch (err) {
                setError(err instanceof Error ? err : new Error('An error occurred'));
            } finally {
                setLoading(false);
            }
        };

        if (id) {
            fetchData();
        }
    }, [id]);

    return { data, loading, error };
}
