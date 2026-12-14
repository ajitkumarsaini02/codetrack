export const getActivityChartTheme = (theme) => {
  const isLight = theme === "light";
  return {
    isLight,
    accentColor: isLight ? "#6930C3" : "#48BFE3",
    terracottaColor: isLight ? "#7400B8" : "#72EFDD",
    gridColor: isLight ? "#D6E0F0" : "#2C2E4F",
    textColor: isLight ? "#4B5578" : "#A9B2CE",
    cardBg: isLight ? "#FFFFFF" : "#151627",
    borderColor: isLight ? "#D6E0F0" : "#2C2E4F",
    headingColor: isLight ? "#131629" : "#F3F5FC",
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
