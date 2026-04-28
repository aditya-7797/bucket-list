import type { MainPlan, SubPoint } from './database';

export const calculateSubPointPercentage = (subPoints: SubPoint[]): number => {
  if (subPoints.length === 0) return 0;
  const completed = subPoints.filter(sp => sp.completed).length;
  return Math.round((completed / subPoints.length) * 100);
};

export const calculateMainPlanPercentage = (mainPlan: MainPlan): number => {
  return calculateSubPointPercentage(mainPlan.subPoints);
};

export const calculateOverallPercentage = (mainPlans: MainPlan[]): number => {
  if (mainPlans.length === 0) return 0;
  const totalPercentage = mainPlans.reduce((sum, plan) => {
    return sum + calculateMainPlanPercentage(plan);
  }, 0);
  return Math.round(totalPercentage / mainPlans.length);
};
