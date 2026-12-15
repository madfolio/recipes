import { chromium } from "playwright";
import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
import { resolve, extname } from "node:path";
import assert from "node:assert/strict";

const root=resolve("dist");
const types={".html":"text/html",".js":"text/javascript",".css":"text/css",".json":"application/json",".jpeg":"image/jpeg",".jpg":"image/jpeg",".png":"image/png"};
const server=createServer(async(req,res)=>{
  try{
    const path=new URL(req.url,"http://localhost").pathname;
    if(!path.startsWith("/recipes/")){res.writeHead(404).end();return;}
    const file=resolve(root,path.slice("/recipes/".length)||"index.html");
    if(file!==root&&!file.startsWith(root+"/")){res.writeHead(403).end();return;}
    const data=await readFile(file);res.writeHead(200,{"Content-Type":types[extname(file)]||"application/octet-stream"});res.end(data);
  }catch{res.writeHead(404).end();}
});
await new Promise(r=>server.listen(0,"127.0.0.1",r));
let browser;
try{
  browser=await chromium.launch({headless:true, ...(process.env.SMOKE_BROWSER ? {executablePath:process.env.SMOKE_BROWSER} : {})});
  const page=await browser.newPage();
  const errors=[];
  page.on("pageerror",e=>{errors.push(e.message);console.error(e);});
  page.on("console",m=>{if(m.type()==="error")console.error(m.text());});
  const url="http://127.0.0.1:"+server.address().port+"/recipes/";
  await page.goto(url);
  await page.getByRole("heading",{name:"Saturday kitchen",exact:true}).waitFor();
  await page.locator(".recipe-card").first().waitFor();
  assert.equal(await page.locator(".recipe-card").count(),JSON.parse(await readFile("public/recipes/index.json","utf8")).length);
  assert.equal(await page.locator(".recipe-card img").count(),0,"recipe cards must be text-only");
  await page.getByLabel("Saturday supper").selectOption("banana-pancakes");
  await page.getByRole("heading",{name:"Shopping list",exact:true}).waitFor();
  assert.ok(await page.locator(".shopping-group").count()>0,"shopping list was generated");
  await page.reload();
  await page.locator(".recipe-card").first().waitFor();
  assert.equal(await page.getByLabel("Saturday supper").inputValue(),"banana-pancakes");
  await page.locator('a[href="#/recipe/banana-pancakes"]').first().click();
  await page.getByRole("heading",{name:"Ingredients",exact:true}).waitFor();
  await page.getByRole("heading",{name:"Method",exact:true}).waitFor();
  assert.equal(await page.locator(".detail img").count(),0,"recipe details must be text-only");
  await page.goto(url+"#/recipe/kosheri");
  await page.getByRole("heading",{name:"Koshari",exact:true}).waitFor();
  assert.equal(await page.locator(".detail img").count(),0,"Koshari must not show a photo");
  await page.getByRole("link",{name:"Add recipe",exact:true}).click();
  await page.getByRole("heading",{name:"Add a recipe",exact:true}).waitFor();
  assert.deepEqual(errors,[]);
  console.log("Browser smoke test passed: project URL, recipes, meal plan, shopping, reload, cooking, import.");
}finally{await browser?.close();server.close();}
