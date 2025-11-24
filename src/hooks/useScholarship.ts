import { useState, useEffect, useLayoutEffect, useMemo, useCallback } from 'react';
import { ScholarshipData, formatAmount, getSummary, getDemographicPreferences, getEligibilityRequirements } from '@/data/scholarshipData';

export const useScholarshipData = (initialData: ScholarshipData) => {
  const [data, setData] = useState<ScholarshipData>(initialData);
  const [isLoading, setIsLoading] = useState(true);

  useLayoutEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch('https://scholarship-matcher-695909452225.us-east1.run.app/api/scholarship?id=152125');
        if (!response.ok) {
          throw new Error('Failed to fetch data');
        }
        const result = await response.json();
        // The API returns { data: { ... }, status: "success" }
        if (result.data) {
          setData(result.data);
        } else {
          setData(result);
        }
      } catch (error) {
        console.error('Error fetching scholarship data:', error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchData();
  }, []);

  // Memoized computed values
  const formattedAmount = useMemo(() => formatAmount(data), [data]);

  const summary = useMemo(() => getSummary(data.description_text, 2), [data.description_text]);

  const demographicPreferences = useMemo(() => getDemographicPreferences(data.demographic_flags), [data.demographic_flags]);

  const eligibilityRequirements = useMemo(() => getEligibilityRequirements(data), [data]);

  const programDetails = useMemo(() => {
    // Extract details from description text
    const desc = data.description_text || '';

    // Extract duration (e.g., "eight weeks")
    const durationMatch = desc.match(/(\w+\s+weeks?)/i);
    const duration = durationMatch ? durationMatch[1] : '8 weeks';

    // Extract location (e.g., "Chicago, IL")
    const locationMatch = desc.match(/([A-Z][a-z]+,\s*[A-Z]{2})/);
    const location = locationMatch ? locationMatch[1] : 'Various Locations';

    // Extract format (e.g., "hybrid")
    const isHybrid = /hybrid/i.test(desc);
    const isRemote = /remote/i.test(desc);
    const isInPerson = /in-person|on-?site/i.test(desc);
    const format = isHybrid ? 'Hybrid' : isRemote ? 'Remote' : isInPerson ? 'In-Person' : 'Hybrid';

    // Extract commitment (e.g., "35 hours a week")
    const commitmentMatch = desc.match(/(\d+\s+hours?\s+(?:a|per)\s+week)/i);
    const commitment = commitmentMatch ? commitmentMatch[1] : 'Varies';

    // Extract focus area from categories or description
    const categories = data.categories_expanded || [];
    const focus = categories.length > 0
      ? categories.map(c => c.label).join(' & ')
      : 'General';

    return {
      duration,
      location,
      format,
      commitment,
      focus
    };
  }, [data.description_text, data.categories_expanded]);

  // Derived state for UI
  const hasFinancialNeed = useMemo(() => data.eligibility_fields.financial_need, [data.eligibility_fields.financial_need]);

  const requiresStandardizedTests = useMemo(() =>
    data.eligibility_fields.sat_required || data.eligibility_fields.act_required,
    [data.eligibility_fields.sat_required, data.eligibility_fields.act_required]
  );

  const demographicTags = useMemo(() => {
    const tags = [];
    if (data.demographic_flags.first_gen) tags.push({ label: 'First-Gen Priority', color: 'blue' });
    if (data.demographic_flags.need_based) tags.push({ label: 'Need-Based', color: 'green' });
    if (data.demographic_flags.minorities) tags.push({ label: 'Diversity Priority', color: 'purple' });
    if (data.demographic_flags.merit_based) tags.push({ label: 'Merit-Based', color: 'yellow' });
    return tags;
  }, [data.demographic_flags]);

  // Update data function (for future API integration)
  const updateData = useCallback((newData: Partial<ScholarshipData>) => {
    setData(prev => ({ ...prev, ...newData }));
  }, []);

  // Refresh data (placeholder for API call)
  const refreshData = useCallback(async () => {
    setIsLoading(true);
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 500));
    setIsLoading(false);
  }, []);

  return {
    data,
    isLoading,
    formattedAmount,
    summary,
    demographicPreferences,
    eligibilityRequirements,
    programDetails,
    hasFinancialNeed,
    requiresStandardizedTests,
    demographicTags,
    updateData,
    refreshData
  };
};

export const useActiveTab = (defaultTab: string = 'overview') => {
  const [activeTab, setActiveTab] = useState(defaultTab);

  const handleTabChange = useCallback((tab: string) => {
    setActiveTab(tab.toLowerCase());
  }, []);

  return {
    activeTab,
    setActiveTab: handleTabChange
  };
};

export const useExpandable = (initialState: boolean = false) => {
  const [isExpanded, setIsExpanded] = useState(initialState);

  const toggle = useCallback(() => {
    setIsExpanded(prev => !prev);
  }, []);

  const expand = useCallback(() => {
    setIsExpanded(true);
  }, []);

  const collapse = useCallback(() => {
    setIsExpanded(false);
  }, []);

  return {
    isExpanded,
    toggle,
    expand,
    collapse
  };
};
