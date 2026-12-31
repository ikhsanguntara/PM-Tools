/**
 * Calculate actual and planned cumulative progress for each week
 * @param {Array} workItems - All work items with progress data
 * @param {Array} weeks - Sorted week objects
 * @returns {{ planned: number[], actual: number[], weekLabels: string[] }}
 */
export function calculateSCurveData(workItems, weeks) {
  const planned = [];
  const actual = [];
  const weekLabels = [];

  let cumPlanned = 0;
  let cumActual = 0;

  for (const week of weeks) {
    weekLabels.push(`W${week.weekNumber}`);
    
    let weeklyPlanned = 0;
    let weeklyActual = 0;

    for (const item of workItems) {
      // Planned
      if (item.planned && item.planned[week.id]) {
        weeklyPlanned += (item.bobot || 0) * (item.planned[week.id].progress_persen || 0) / 100;
      }
      
      // Actual
      if (item.progress && item.progress[week.id]) {
        weeklyActual += (item.bobot || 0) * (item.progress[week.id].progress_persen || 0) / 100;
      }
    }

    cumPlanned += weeklyPlanned;
    cumActual += weeklyActual;

    planned.push(cumPlanned);
    actual.push(cumActual);
  }

  return { planned, actual, weekLabels };
}

/**
 * Calculate weekly planned progress
 * @param {Array} workItems 
 * @param {Array} weeks 
 * @returns {number[]}
 */
export function calculateWeeklyPlanned(workItems, weeks) {
  return weeks.map(week => {
    return workItems.reduce((sum, item) => {
      const p = item.planned && item.planned[week.id] ? item.planned[week.id].progress_persen : 0;
      return sum + (item.bobot || 0) * (p || 0) / 100;
    }, 0);
  });
}

/**
 * Calculate weekly actual progress
 * @param {Array} workItems 
 * @param {Array} weeks 
 * @returns {number[]}
 */
export function calculateWeeklyActual(workItems, weeks) {
  return weeks.map(week => {
    return workItems.reduce((sum, item) => {
      const p = item.progress && item.progress[week.id] ? item.progress[week.id].progress_persen : 0;
      return sum + (item.bobot || 0) * (p || 0) / 100;
    }, 0);
  });
}

/**
 * Calculate category progress
 * @param {Array} workItems 
 * @returns {Array}
 */
export function calculateCategoryProgress(workItems) {
  const categories = {};

  for (const item of workItems) {
    const cat = item.category || 'Uncategorized';
    if (!categories[cat]) {
      categories[cat] = { totalBobot: 0, currentProgress: 0 };
    }
    categories[cat].totalBobot += (item.bobot || 0);
    
    // Find latest progress
    let latestProg = 0;
    if (item.progress) {
      const progValues = Object.values(item.progress);
      if (progValues.length > 0) {
        latestProg = Math.max(...progValues.map(p => p.progress_persen || 0));
      }
    }
    
    categories[cat].currentProgress += (item.bobot || 0) * (latestProg / 100);
  }

  return Object.keys(categories).map(cat => ({
    name: cat,
    bobot: categories[cat].totalBobot,
    progress: categories[cat].totalBobot > 0 
      ? (categories[cat].currentProgress / categories[cat].totalBobot) * 100 
      : 0
  }));
}

/**
 * Calculate overdue items
 * @param {Array} workItems 
 * @param {Array} weeks 
 * @param {string} currentWeekId 
 * @returns {Array}
 */
export function calculateOverdueItems(workItems, weeks, currentWeekId) {
  const overdue = [];
  
  if (!currentWeekId) return overdue;

  const currentWeekIdx = weeks.findIndex(w => w.id === currentWeekId);
  if (currentWeekIdx === -1) return overdue;

  for (const item of workItems) {
    let plannedTotal = 0;
    let actualTotal = 0;

    for (let i = 0; i <= currentWeekIdx; i++) {
      const wId = weeks[i].id;
      if (item.planned && item.planned[wId]) {
        plannedTotal = item.planned[wId].progress_persen || 0; // assuming it's cumulative or we sum it, but usually progress is cumulative
      }
      if (item.progress && item.progress[wId]) {
        actualTotal = item.progress[wId].progress_persen || 0;
      }
    }

    if (plannedTotal > actualTotal) {
      overdue.push(item);
    }
  }

  return overdue;
}

/**
 * Calculate deviation between planned and actual
 * @param {number} planned 
 * @param {number} actual 
 * @returns {number}
 */
export function calculateDeviation(planned, actual) {
  return actual - planned;
}

/**
 * Calculate total project progress
 * @param {Array} workItems 
 * @returns {number}
 */
export function calculateProjectProgress(workItems) {
  let totalProgress = 0;
  let totalBobot = 0;

  for (const item of workItems) {
    let latestProg = 0;
    if (item.progress) {
      const progValues = Object.values(item.progress);
      if (progValues.length > 0) {
        latestProg = Math.max(...progValues.map(p => p.progress_persen || 0));
      }
    }
    totalProgress += (item.bobot || 0) * (latestProg / 100);
    totalBobot += (item.bobot || 0);
  }

  return totalBobot > 0 ? (totalProgress / totalBobot) * 100 : 0;
}
