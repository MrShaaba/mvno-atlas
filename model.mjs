export const DEFAULT_ASSUMPTIONS = Object.freeze({segmentPct:10,capturePct:1,arpu:10,variableCost:7,fixedCost:10000});

// An illustrative steady-state funnel, not a forecast, valuation or operating report.
export function estimate(country, input=DEFAULT_ASSUMPTIONS) {
  const assumptions={...DEFAULT_ASSUMPTIONS,...input};
  for(const [key,max] of Object.entries({segmentPct:100,capturePct:100,arpu:10000,variableCost:10000,fixedCost:1e10})) {
    const value=assumptions[key];
    if(typeof value!=='number'||!Number.isFinite(value)||value<0||value>max) throw Error(`${key} must be a number between 0 and ${max}.`);
  }
  const population=country?.metrics?.population, internet=country?.metrics?.internet;
  const warnings=['Illustrative USD assumptions; not observed operator performance or company valuation.','Internet users are a broad connected-population proxy, not unique mobile subscribers or a verified addressable market.','Excludes acquisition cost, churn, capital expenditure, financing, tax, spectrum and licensing costs. Wholesale access and affordability are not verified.'];
  const empty={available:false,connectedPopulation:null,targetPopulation:null,subscribers:null,monthlyRevenue:null,annualRevenue:null,monthlyContribution:null,monthlySurplus:null,breakEvenSubscribers:null,warnings,assumptions};
  if(typeof population?.value!=='number'||!Number.isFinite(population.value)||population.value<=0||typeof internet?.value!=='number'||!Number.isFinite(internet.value)||internet.value<0||internet.value>100) {
    warnings.unshift('Population or internet-use data is unavailable or invalid. No estimate was calculated.');return empty;
  }
  if(population.year!==internet.year)warnings.unshift(`Mixed observation years: population ${population.year??'unknown'}, internet use ${internet.year??'unknown'}.`);
  if([population.year,internet.year].some(y=>!y||Number(y)<2023)) warnings.unshift('Some source observations are old or undated; review before comparing markets.');
  const connectedPopulation=population.value*internet.value/100;
  const targetPopulation=connectedPopulation*assumptions.segmentPct/100;
  const subscribers=Math.floor(targetPopulation*assumptions.capturePct/100);
  const monthlyRevenue=subscribers*assumptions.arpu;
  const unitContribution=assumptions.arpu-assumptions.variableCost;
  const monthlyContribution=subscribers*unitContribution;
  const monthlySurplus=monthlyContribution-assumptions.fixedCost;
  const breakEvenSubscribers=unitContribution>0?Math.ceil(assumptions.fixedCost/unitContribution):null;
  if(unitContribution<=0)warnings.unshift('No positive contribution per subscriber; subscriber growth does not cover fixed costs.');
  return {available:true,connectedPopulation,targetPopulation,subscribers,monthlyRevenue,annualRevenue:monthlyRevenue*12,monthlyContribution,monthlySurplus,breakEvenSubscribers,warnings,assumptions};
}
