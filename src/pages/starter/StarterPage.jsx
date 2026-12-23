import Breadcrumb from '../../components/Common/Breadcrumb';

export default function StarterPage() {
  return (
    <div className="space-y-6">
      <Breadcrumb title="Platform" breadcrumbItem="Starter Page" />
      <div className="infliq-card p-8 text-center space-y-3">
        <h2 className="text-lg font-bold">INFLIQ Blank Starter Page</h2>
        <p className="text-sm text-[var(--text-secondary)] max-w-lg mx-auto">
          Use this clean starter canvas to build new INFLIQ modules with full support for Dark Mode,
          RTL Mode, Vertical/Horizontal layouts, and Redux Toolkit state.
        </p>
      </div>
    </div>
  );
}
