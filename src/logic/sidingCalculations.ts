export interface SidingInput {
    squareFeet: number;
    stories: '1' | '2' | '3+';
    material: 'vinyl' | 'fiber-cement' | 'wood' | 'aluminum' | 'stucco';
    removeOld: boolean;
    insulation: boolean;
    damageType: 'normal' | 'storm' | 'water';
    accessibility: 'easy' | 'moderate' | 'difficult';
}

export interface SidingResult {
    totalLow: number;
    totalHigh: number;
    materialCostLow: number;
    materialCostHigh: number;
    laborCostLow: number;
    laborCostHigh: number;
    removalCostLow: number;
    removalCostHigh: number;
    insulationCostLow: number;
    insulationCostHigh: number;
    costPerSqFtLow: number;
    costPerSqFtHigh: number;
    materialLabel: string;
    storiesLabel: string;
    damageNote: string;
}

export function calculateSidingCost(input: SidingInput): SidingResult {
    const sqFt = Math.max(1, input.squareFeet);

    // Material costs per sq ft
    const materialCosts: Record<string, { low: number; high: number }> = {
        'vinyl': { low: 4, high: 8 },
        'fiber-cement': { low: 6, high: 12 },
        'wood': { low: 7, high: 15 },
        'aluminum': { low: 5, high: 10 },
        'stucco': { low: 8, high: 16 }
    };

    // Labor costs per sq ft by stories
    const laborCosts: Record<string, { low: number; high: number }> = {
        '1': { low: 2, high: 4 },
        '2': { low: 3, high: 6 },
        '3+': { low: 5, high: 8 }
    };

    // Removal costs per sq ft
    const removalCost = { low: 1.50, high: 3.50 };

    // Insulation upgrade per sq ft
    const insulationCost = { low: 1.50, high: 3.00 };

    // Damage multipliers (low, high)
    const damageMultipliers: Record<string, { low: number; high: number }> = {
        'normal': { low: 1.0, high: 1.0 },
        'storm': { low: 1.10, high: 1.20 },
        'water': { low: 1.15, high: 1.30 }
    };

    // Accessibility multipliers
    const accessMultipliers: Record<string, number> = {
        'easy': 1.0,
        'moderate': 1.10,
        'difficult': 1.20
    };

    // Get base costs
    const material = materialCosts[input.material];
    const labor = laborCosts[input.stories];
    const damage = damageMultipliers[input.damageType];
    const accessMult = accessMultipliers[input.accessibility];

    // Calculate base material cost
    const materialCostLow = Math.round(material.low * sqFt);
    const materialCostHigh = Math.round(material.high * sqFt);

    // Calculate labor cost with access multiplier
    const laborCostLow = Math.round(labor.low * sqFt * accessMult);
    const laborCostHigh = Math.round(labor.high * sqFt * accessMult);

    // Calculate optional costs
    const removalCostLow = input.removeOld ? Math.round(removalCost.low * sqFt) : 0;
    const removalCostHigh = input.removeOld ? Math.round(removalCost.high * sqFt) : 0;
    const insulationCostLow = input.insulation ? Math.round(insulationCost.low * sqFt) : 0;
    const insulationCostHigh = input.insulation ? Math.round(insulationCost.high * sqFt) : 0;

    // Calculate subtotal before damage multiplier
    const subtotalLow = materialCostLow + laborCostLow + removalCostLow + insulationCostLow;
    const subtotalHigh = materialCostHigh + laborCostHigh + removalCostHigh + insulationCostHigh;

    // Apply damage multiplier to total
    const totalLow = Math.round(subtotalLow * damage.low);
    const totalHigh = Math.round(subtotalHigh * damage.high);

    // Cost per sq ft
    const costPerSqFtLow = Math.round((totalLow / sqFt) * 100) / 100;
    const costPerSqFtHigh = Math.round((totalHigh / sqFt) * 100) / 100;

    // Labels
    const materialLabels: Record<string, string> = {
        'vinyl': 'Vinyl Siding',
        'fiber-cement': 'Fiber Cement',
        'wood': 'Wood Siding',
        'aluminum': 'Aluminum Siding',
        'stucco': 'Stucco'
    };

    const storiesLabels: Record<string, string> = {
        '1': '1 Story',
        '2': '2 Stories',
        '3+': '3+ Stories'
    };

    const damageNotes: Record<string, string> = {
        'normal': 'Normal wear replacement',
        'storm': 'Storm damage (+10-20% for emergency/expedited work)',
        'water': 'Water damage (+15-30% for moisture remediation)'
    };

    return {
        totalLow,
        totalHigh,
        materialCostLow,
        materialCostHigh,
        laborCostLow,
        laborCostHigh,
        removalCostLow,
        removalCostHigh,
        insulationCostLow,
        insulationCostHigh,
        costPerSqFtLow,
        costPerSqFtHigh,
        materialLabel: materialLabels[input.material],
        storiesLabel: storiesLabels[input.stories],
        damageNote: damageNotes[input.damageType]
    };
}
