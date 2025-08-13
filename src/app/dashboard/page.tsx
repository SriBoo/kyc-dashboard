import Sidebar from './components/Sidebar';
import Navbar from './components/Navbar';
import KYCStats from './components/KYCStats';
import BarChart from './components/BarChart';
import StatusCards from './components/StatusCards';
import ProgressBars from './components/ProgressBars';
import CircularChart from './components/CircularChart';
import PANStats from './components/PANStats';

export default function Dashboard() {
  return (
    <div className="flex min-h-screen bg-gray-50 dark:bg-gray-900">
      {/* Sidebar */}
      <Sidebar />

      {/* Main Content */}
      <div className="flex-1 flex flex-col">
        {/* Top Navbar */}
        <Navbar />

        {/* Dashboard Sections */}
        <main className="p-6 space-y-8">
          {/* Section: Total KYCs */}
          <section>
            <h2 className="text-xl font-semibold text-gray-800 dark:text-gray-200 mb-4">
              Total KYCs
            </h2>
            <KYCStats />
          </section>

          {/* Section: Bar Chart */}
          <section>
            <h2 className="text-xl font-semibold text-gray-800 dark:text-gray-200 mb-4">
              Individual vs Non-Individual
            </h2>
            <BarChart />
          </section>

          {/* Section: KYC Status */}
          <section>
            <h2 className="text-xl font-semibold text-gray-800 dark:text-gray-200 mb-4">
              KYC Status
            </h2>
            <StatusCards />
          </section>

          {/* Section: RI & NRI Progress */}
          <section>
            <h2 className="text-xl font-semibold text-gray-800 dark:text-gray-200 mb-4">
              RI & NRI Progress
            </h2>
            <ProgressBars />
          </section>

          {/* Section: PANs Overview */}
          <section>
            <h2 className="text-xl font-semibold text-gray-800 dark:text-gray-200 mb-4">
              PANs Solicited Overview
            </h2>
            <CircularChart />
          </section>

          {/* Section: PAN & Data Stats */}
          <section>
            <h2 className="text-xl font-semibold text-gray-800 dark:text-gray-200 mb-4">
              PAN & Data Stats
            </h2>
            <PANStats />
          </section>
        </main>
      </div>
    </div>
  );
}