const {chromium}=require("playwright"),fs=require("fs"),http=require("http"),D=process.argv[2]||__dirname;
const ty={js:"text/javascript",html:"text/html;charset=utf-8",png:"image/png",webmanifest:"application/manifest+json"};
(async()=>{const srv=http.createServer((q,r)=>{let u=q.url.split("?")[0];if(u==="/")u="/index.html";try{const b=fs.readFileSync(D+u);r.setHeader("content-type",ty[u.split(".").pop()]||"text/plain");r.end(b)}catch{r.writeHead(404).end()}}).listen(8099);
const b=await chromium.launch();
await Promise.all([["m",390,844,"light"],["d",1280,800,"light"],["md",390,844,"dark"]].map(async([n,w,h,cs])=>{
 const c=await b.newContext({viewport:{width:w,height:h},colorScheme:cs,hasTouch:w<500,geolocation:{latitude:7.80,longitude:98.32},permissions:["geolocation"]});const p=await c.newPage();const err=[],o=[];p.on("pageerror",e=>err.push(e.message));p.on("console",m=>m.type()=="error"&&err.push(m.text()));
 await p.route(/open-meteo/,r=>r.fulfill({headers:{"access-control-allow-origin":"*"},json:{daily:{time:["2027-01-09"],temperature_2m_max:[31.6],precipitation_probability_max:[20]}}}));
 await p.clock.setFixedTime(new Date("2027-01-10T18:00:00+07:00"));
 const of=async t=>{const x=await p.evaluate(()=>[document.documentElement.scrollWidth,innerWidth]);if(x[0]>x[1])o.push("OVERFLOW "+t+x)};
 await p.goto("file://"+D+"/index.html");await p.waitForTimeout(500);await p.screenshot({path:n+"1.png",fullPage:true});await of("start");
 await p.click('[data-kat="essen"]');await p.waitForTimeout(300);o.push(await p.textContent("#zahl"));await p.screenshot({path:n+"2.png"});await of("orte");
 await p.selectOption("#sort","gut");o.push(await p.textContent("#list h3"));await p.click("#list summary");await p.waitForTimeout(100);await p.screenshot({path:n+"3.png"});
 await p.click('[data-f="auf"]');o.push("offen "+await p.textContent("#zahl"));
 await p.click('[data-f="fav"]');if(w<500)await p.click("#modus");await p.click("#zsued");const bx=await p.locator('#svg .pin[data-id="nai-harn"] circle').boundingBox();await p.mouse.click(bx.x+bx.width/2,bx.y+bx.height/2);await p.waitForTimeout(100);o.push("card "+await p.textContent("#card h3"));await p.screenshot({path:n+"4.png"});
 await p.click("#card .merk");await p.click('#tabs a[href="#merken"]');await p.waitForTimeout(400);await p.screenshot({path:n+"5.png"});await of("merken");
 await p.click('#tabs a[href="#wissen"]');await p.waitForTimeout(400);await p.screenshot({path:n+"6.png",fullPage:true});await of("wissen");await p.click("[data-satz='1']");await p.click("#gz");await p.goBack();o.push("zurück "+await p.evaluate(()=>location.hash));
 await p.click('#tabs a[href="#start"]');await p.waitForTimeout(300);await p.click("#tipps button");await p.waitForTimeout(200);o.push("tipp "+await p.textContent("#card h3"));
 await p.goto("http://localhost:8099/?m=red-chair,kata-beach,xx");await p.waitForTimeout(400);o.push(await p.textContent("#gtext"));await p.click("#gnehmen");o.push(await p.textContent("#n"));o.push("Wetter "+(await p.textContent("#wetter")).length);
 if(fs.existsSync(D+"/sw.js")){await p.waitForTimeout(1500);await c.setOffline(true);await p.reload().catch(e=>o.push("offline "+e.message));o.push("offline ok "+await p.locator("#kat button").count());}
 console.log(n,o.join(" | "),"\n Fehler",err.filter(x=>!/ERR_|404/.test(x)));await c.close()}));
await b.close();srv.close()})()
