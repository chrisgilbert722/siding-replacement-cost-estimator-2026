import { useState } from 'react';
import Header from './components/Header';
import InputCard from './components/InputCard';
import ResultsPanel from './components/ResultsPanel';
import AdContainer from './components/AdContainer';
import BreakdownTable from './components/BreakdownTable';
import SEOText from './components/SEOText';
import Footer from './components/Footer';
import { SidingInput, calculateSidingCost } from './logic/sidingCalculations';

const defaultValues: SidingInput = {
    squareFeet: 1500,
    stories: '1',
    material: 'vinyl',
    removeOld: true,
    insulation: false,
    damageType: 'normal',
    accessibility: 'easy'
};

export default function App() {
    const [values, setValues] = useState<SidingInput>(defaultValues);
    const result = calculateSidingCost(values);

    return (
        <div className="container">
            <Header />
            <InputCard values={values} onChange={setValues} />
            <ResultsPanel result={result} />
            <AdContainer slot="native-mid" format="horizontal" />
            <BreakdownTable result={result} />
            <SEOText />
            <Footer />
            <AdContainer slot="sticky-footer" format="horizontal" sticky />
        </div>
    );
}
