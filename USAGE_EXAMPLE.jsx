// ====== HOW TO USE IN Reports.jsx ======

import IncidentReportCard from "../components/cards/IncidentReportCard";
import { incidentDepartmentData, workOrderDepartmentData } from "../data/incidentReportData";

export default function Reports() {
  return (
    <div className="flex min-h-screen bg-gray-50">
      {/* ... Sidebar and Header ... */}

      <main className="bg-gray-100 m-4 space-y-6">
        {/* ... Other content ... */}

        {/* Using the component - Single line! */}
        <IncidentReportCard 
          title={incidentDepartmentData.title}
          headerColor={incidentDepartmentData.headerColor}
          headerStats={incidentDepartmentData.headerStats}
          departments={incidentDepartmentData.departments}
        />

        <IncidentReportCard 
          title={workOrderDepartmentData.title}
          headerColor={workOrderDepartmentData.headerColor}
          headerStats={workOrderDepartmentData.headerStats}
          departments={workOrderDepartmentData.departments}
        />
      </main>
    </div>
  );
}
