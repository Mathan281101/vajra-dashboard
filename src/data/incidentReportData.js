// Example data structure for mockData.js
export const incidentDepartmentData = {
  title: "Incident Reported per department",
  headerColor: "bg-[#56ABF8]",
  headerStats: {
    reported: "Incidents Reported : 5",
    open: "Incidents Open : 20",
    downtime: "Total Downtime : 7 min 22 sec"
  },
  departments: [
    {
      name: "Anesthesiology",
      assets: [
        {
          name: "Stretcher",
          code: "A001234",
          startDate: "21-08-2025",
          clearDate: "26-08-2025"
        },
        {
          name: "Monitor",
          code: "A001235",
          startDate: "21-08-2025",
          clearDate: "26-08-2025"
        },
        {
          name: "Ventilator",
          code: "A001236",
          startDate: "21-08-2025",
          clearDate: "26-08-2025"
        }
      ]
    },
    {
      name: "Radiology",
      assets: [
        {
          name: "X-Ray Machine",
          code: "A002001",
          startDate: "21-08-2025",
          clearDate: "26-08-2025"
        },
        {
          name: "CT Scanner",
          code: "A002002",
          startDate: "21-08-2025",
          clearDate: "26-08-2025"
        },
        {
          name: "Ultrasound",
          code: "A002003",
          startDate: "21-08-2025",
          clearDate: "26-08-2025"
        }
      ]
    }
  ]
};

export const workOrderDepartmentData = {
  title: "Work order Reported per department",
  headerColor: "bg-[#1E3A8A]",
  headerStats: {
    reported: "Orders Reported : 8",
    open: "Orders Open : 15",
    downtime: "Total Downtime : 5 min 10 sec"
  },
  departments: [
    {
      name: "Anesthesiology",
      assets: [
        {
          name: "Stretcher",
          code: "A001234",
          startDate: "21-08-2025",
          clearDate: "26-08-2025"
        },
        {
          name: "Monitor",
          code: "A001235",
          startDate: "21-08-2025",
          clearDate: "26-08-2025"
        },
        {
          name: "Ventilator",
          code: "A001236",
          startDate: "21-08-2025",
          clearDate: "26-08-2025"
        }
      ]
    },
    {
      name: "Radiology",
      assets: [
        {
          name: "X-Ray Machine",
          code: "A002001",
          startDate: "21-08-2025",
          clearDate: "26-08-2025"
        },
        {
          name: "CT Scanner",
          code: "A002002",
          startDate: "21-08-2025",
          clearDate: "26-08-2025"
        },
        {
          name: "Ultrasound",
          code: "A002003",
          startDate: "21-08-2025",
          clearDate: "26-08-2025"
        }
      ]
    }
  ]
};
