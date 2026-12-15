import { useEffect, useState, useRef } from "react";
import { toApiUrl, usesPlannerApi } from "../utils/api";

export type WeekPlan = Record<"saturday"|"sunday"|"monday"|"tuesday"|"wednesday"|"thursday"|"friday", string | null>;
const EMPTY_WEEK: WeekPlan = { saturday:null, sunday:null, monday:null, tuesday:null, wednesday:null, thursday:null, friday:null };
function storageKey(week: string) { return "our-kitchen:week:" + week; }

export function useMealPlanner(weekKey: string, isEditable: boolean) {
  const [plan, setPlan] = useState<WeekPlan>(EMPTY_WEEK);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const busy = useRef(false);
  useEffect(() => {
    let active = true;
    async function load() {
      let value: Partial<WeekPlan> | null;
      if (usesPlannerApi) {
        const res = await fetch(toApiUrl("/planner/" + weekKey));
        if (!res.ok) throw new Error("Planner unavailable");
        value = await res.json();
      } else value = JSON.parse(localStorage.getItem(storageKey(weekKey)) ?? "null");
      if (active) setPlan({...EMPTY_WEEK, ...value});
    }
    setLoading(true);
    setError("");
    load().catch(() => { if (active) setError("Could not load this week's plan. Refresh to retry."); })
      .finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, [weekKey]);
  async function updateDay(day: keyof WeekPlan, recipeId: string | null) {
    if (!isEditable || loading || busy.current || error) return;
    busy.current = true;
    setSaving(true);
    const updated = {...plan,[day]:recipeId};
    try {
      if (usesPlannerApi) {
        const res = await fetch(toApiUrl("/planner/" + weekKey), {method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(updated)});
        if (!res.ok) throw new Error("Save failed");
      } else localStorage.setItem(storageKey(weekKey),JSON.stringify(updated));
      setPlan(updated);
    } catch { setError("Could not save the plan. Your previous plan is unchanged. Refresh to retry."); }
    finally { busy.current = false; setSaving(false); }
  }
  return {plan,updateDay,loading,saving,error};
}
