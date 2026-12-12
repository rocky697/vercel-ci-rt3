console.log("ci-rt test start", new Date().toISOString());
console.log("CI env keys:", Object.keys(process.env).filter(k => /^(VERCEL|CI|TURBO|GITHUB)/.test(k)).sort().join(","));
console.log("ok");
// trigger 1797091247
console.log("RT_SECRET present:", !!process.env.RT_SECRET, "len:", (process.env.RT_SECRET||"").length, "RT_PLAIN:", process.env.RT_PLAIN);
console.log("fork PR task ran; artifacts token present:", !!process.env.VERCEL_ARTIFACTS_TOKEN);
// fork push 1797092712938471668
// fork push 1797092954342972826
// fork push 1797093193631486787
// fork push 1797093433369592808
