export const getActivityChartTheme = (theme) => {
  const isLight = theme === "light";
  return {
    isLight,
    accentColor: isLight ? "#09A1A1" : "#F6C992",
    terracottaColor: isLight ? "#30525C" : "#D396A6",
    gridColor: isLight ? "#DFD3C3" : "#2F4852",
    textColor: isLight ? "#5484A4" : "#ACC0D3",
    cardBg: isLight ? "#FFFFFF" : "#19272D",
    borderColor: isLight ? "#DFD3C3" : "#2F4852",
    headingColor: isLight ? "#1F353C" : "#F7F3EE",
  };
};

export const emptyWeekData = [
  { day: "Mon", solved: 0 },
  { day: "Tue", solved: 0 },
  { day: "Wed", solved: 0 },
  { day: "Thu", solved: 0 },
  { day: "Fri", solved: 0 },
  { day: "Sat", solved: 0 },
  { day: "Sun", solved: 0 },
];
