export const PayrollClassicEmployee = [
    {
      id: "home",
      title: "Home",
      translate: "HOME",
      type: "item",
      icon: "heroicons-outline:home",
      url: "/home",
    },
    {
      id: "configuration",
      title: "Configuration",
      type: "item",
      icon: "heroicons-outline:adjustments",
      translate: "CONFIGURATION",
      url:"/company/details",
    },
    {
      id: "employee",
      title: "Employee",
      type: "item",
      icon: "heroicons-outline:user",
      translate: "EMPLOYEE",
      url: "/profile",
    },
    {
      id: "leave",
      title: "Leave",
      type: "collapse",
      icon: "heroicons-outline:login",
      translate: "Leave",
      children: [
        {
          id: "leave",
          title: "Leave",
          type: "item",
          url: "/leave",
          end: true,
        },
        {
          id: "leave-management",
          title: "Leave Management",
          type: "item",
          url: "/holiday_time_management",
          end: true,
        },
      ],
    },
  ];