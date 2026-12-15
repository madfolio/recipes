import { useState } from "react";
import { Link } from "react-router-dom";

const prompt = `Add a recipe to my GitHub cookbook, madfolio/recipes, using the attached photo or recipe text.
1. Identify the title, source (book, author and page if known), ingredient quantities, units, preparation and cooking times, serving count and method.
2. Use the existing JSON schema in public/recipes/.template.json. Use a unique lowercase hyphenated id, metric units where unambiguous, null for missing quantities/times/servings, and sensible tags. Preserve ingredient facts. Write the method concisely in original wording. Do not guess unclear quantities or details: flag them for review. Do not store or publish the photographed page.
3. Show me the draft for review, including any ambiguities. Preserve source credit. Only after approval, create a separate branch from the latest main, add the JSON file to public/recipes/ and update public/recipes/index.json in the same commit. Open a pull request targeting main for my review. All recipe additions and changes must go through a pull request; never commit directly to main or merge the pull request yourself. Check for duplicates and preserve all existing recipes. Only publish material I have rights to share.
4. Give me the pull request link and confirm that it remains unmerged and undeployed. I will review and merge it myself.`;
export default function AddRecipe() {
  const [status,setStatus]=useState("");
  return <main className="page import-page">
    <Link to="/">← Back to meal planning</Link>
    <div className="eyebrow">GROW YOUR COOKBOOK</div><h1>Add a recipe</h1>
    <p className="intro">A photo is the input, not part of the published cookbook. Use ChatGPT to turn the page into structured ingredients and a method, then add the reviewed recipe to GitHub.</p>
    <section className="panel">
      <h2>From cookbook to kitchen</h2>
      <ol><li>Photograph the recipe, including the ingredients and method.</li><li>Copy the instructions below and open ChatGPT.</li><li>Attach the photo, paste the instructions and review the transcription.</li><li>Ask ChatGPT to open a pull request with the approved JSON and index update.</li><li>Review and merge the pull request yourself. Once the site redeploys, refresh the recipe collection.</li></ol>
      <div className="feedback-actions"><button className="primary-action" onClick={async()=>{try{await navigator.clipboard.writeText(prompt);setStatus("Instructions copied.");}catch{setStatus("Select and copy the instructions below.");}}}>Copy import instructions</button><a className="secondary" href="https://chatgpt.com/" target="_blank" rel="noreferrer">Open ChatGPT</a></div>
      <p role="status" className="muted">{status}</p><details open={status.startsWith("Select")}><summary>View import instructions</summary><pre>{prompt}</pre></details>
    </section>
    <section className="panel"><h2>Adding it manually</h2><p>Use the <a href="https://github.com/madfolio/recipes/blob/main/public/recipes/.template.json" target="_blank" rel="noreferrer">recipe template</a>, add a new JSON file and update <a href="https://github.com/madfolio/recipes/blob/main/public/recipes/index.json" target="_blank" rel="noreferrer">the recipe index</a> on a separate branch, then open a pull request for review. The repository and published site are public; do not include private information or publish unlicensed photos or copied expressive text.</p></section>
  </main>;
}
