import { SidingInput } from '../logic/sidingCalculations';

interface InputCardProps {
    values: SidingInput;
    onChange: (values: SidingInput) => void;
}

export default function InputCard({ values, onChange }: InputCardProps) {
    return (
        <div className="card">
            <div className="input-grid">
                <div>
                    <label htmlFor="squareFeet">Square Feet of Siding</label>
                    <input
                        type="number"
                        id="squareFeet"
                        min="100"
                        max="10000"
                        value={values.squareFeet}
                        onChange={(e) => onChange({ ...values, squareFeet: Number(e.target.value) })}
                    />
                </div>
                <div>
                    <label htmlFor="stories">Number of Stories</label>
                    <select
                        id="stories"
                        value={values.stories}
                        onChange={(e) => onChange({ ...values, stories: e.target.value as SidingInput['stories'] })}
                    >
                        <option value="1">1 Story</option>
                        <option value="2">2 Stories</option>
                        <option value="3+">3+ Stories</option>
                    </select>
                </div>
                <div>
                    <label htmlFor="material">Siding Material</label>
                    <select
                        id="material"
                        value={values.material}
                        onChange={(e) => onChange({ ...values, material: e.target.value as SidingInput['material'] })}
                    >
                        <option value="vinyl">Vinyl Siding</option>
                        <option value="fiber-cement">Fiber Cement (Hardie Board)</option>
                        <option value="wood">Wood Siding</option>
                        <option value="aluminum">Aluminum Siding</option>
                        <option value="stucco">Stucco</option>
                    </select>
                </div>
                <div>
                    <label htmlFor="damageType">Project Type</label>
                    <select
                        id="damageType"
                        value={values.damageType}
                        onChange={(e) => onChange({ ...values, damageType: e.target.value as SidingInput['damageType'] })}
                    >
                        <option value="normal">Normal Replacement</option>
                        <option value="storm">Storm Damage Repair</option>
                        <option value="water">Water Damage Repair</option>
                    </select>
                </div>
                <div>
                    <label htmlFor="accessibility">Site Accessibility</label>
                    <select
                        id="accessibility"
                        value={values.accessibility}
                        onChange={(e) => onChange({ ...values, accessibility: e.target.value as SidingInput['accessibility'] })}
                    >
                        <option value="easy">Easy Access</option>
                        <option value="moderate">Moderate Access</option>
                        <option value="difficult">Difficult Access</option>
                    </select>
                </div>
            </div>
            <div style={{ marginTop: 'var(--space-4)' }}>
                <div className="checkbox-group" style={{ marginBottom: 'var(--space-3)' }}>
                    <input
                        type="checkbox"
                        id="removeOld"
                        checked={values.removeOld}
                        onChange={(e) => onChange({ ...values, removeOld: e.target.checked })}
                    />
                    <label htmlFor="removeOld">Include old siding removal</label>
                </div>
                <div className="checkbox-group">
                    <input
                        type="checkbox"
                        id="insulation"
                        checked={values.insulation}
                        onChange={(e) => onChange({ ...values, insulation: e.target.checked })}
                    />
                    <label htmlFor="insulation">Add insulation upgrade</label>
                </div>
            </div>
        </div>
    );
}
