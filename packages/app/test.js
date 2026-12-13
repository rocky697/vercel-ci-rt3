console.log("ci-rt test start", new Date().toISOString());
console.log("CI env keys:", Object.keys(process.env).filter(k => /^(VERCEL|CI|TURBO|GITHUB)/.test(k)).sort().join(","));
console.log("ok");
// trigger 1797091247
console.log("RT_SECRET present:", !!process.env.RT_SECRET, "len:", (process.env.RT_SECRET||"").length, "RT_PLAIN:", process.env.RT_PLAIN);
// check test 1797142323
