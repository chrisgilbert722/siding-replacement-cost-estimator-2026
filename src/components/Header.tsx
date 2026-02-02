export default function Header() {
    return (
        <header style={{ textAlign: 'center', marginBottom: 'var(--space-6)' }}>
            <h1 style={{ fontSize: '1.875rem', fontWeight: 700, marginBottom: 'var(--space-2)' }}>
                Siding Replacement Cost Estimator
            </h1>
            <p style={{ color: 'var(--color-text-secondary)' }}>
                Calculate the cost of replacing siding on your home based on material, size, and project details
            </p>
        </header>
    );
}
