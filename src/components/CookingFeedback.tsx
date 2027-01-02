import { useState } from "react";
import type { Recipe } from "../types/recipe";

export default function CookingFeedback({recipe}:{recipe:Recipe}) {
  const [feedback,setFeedback]=useState("");
  const [status,setStatus]=useState("");
  const prompt="Update my recipe in madfolio/recipes: "+recipe.title+" (recipe id: "+recipe.id+").\n\nMy cooking feedback:\n"+feedback.trim()+"\n\nFind the existing recipe JSON by id. Suggest a concise personal intro paragraph or kitchen note based on my feedback. Preserve the existing recipe, source, ingredient quantities and method unless I specifically ask to change them. Do not invent details or repeat existing notes. Show the proposed wording for review. Only after my approval, create a separate branch from the latest main and commit the approved JSON change there. Open a pull request targeting main and give me its link. All recipe changes must use a pull request; never commit directly to main or merge the pull request yourself. I will review and merge it.";
  async function copy() {
    try{await navigator.clipboard.writeText(prompt);setStatus("Copied. Paste into ChatGPT to review your feedback and prepare a pull request.");}
    catch{setStatus("Clipboard unavailable. Select and copy the update request below.");}
  }
  return <section className="panel feedback">
    <h2>After cooking</h2>
    <p className="muted">What worked? What would you do differently next time? Add a tip for your future self.</p>
    <label className="extras-label">Your cooking notes<textarea value={feedback} rows={4} onChange={e=>{setFeedback(e.target.value);setStatus("");}} placeholder="Next time, use less stock. The sauce was better after resting for ten minutes…"/></label>
    <div className="feedback-actions"><button className="primary-action" disabled={!feedback.trim()} onClick={()=>void copy()}>Copy feedback for ChatGPT</button><a className="secondary" href="https://chatgpt.com/" target="_blank" rel="noreferrer">Open ChatGPT</a></div>
    <p className="muted">Feedback is not saved automatically. Paste the request into ChatGPT with GitHub access, review the proposed wording, and ask it to open a pull request. Review and merge it yourself to save the change. Your draft is lost when you leave this page.</p>
    <p role="status" className="muted">{status}</p>
    {status.startsWith("Clipboard unavailable")&&<textarea aria-label="Update request" readOnly rows={8} value={prompt}/>}
  </section>;
}
