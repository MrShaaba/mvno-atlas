import test from 'node:test';
import assert from 'node:assert/strict';
import {estimate,DEFAULT_ASSUMPTIONS} from '../model.mjs';
const country={metrics:{population:{value:1e6,year:2025},internet:{value:50,year:2025},mobile:{value:140,year:2025}}};
test('transparent funnel and consistent USD monthly/annual accounting',()=>{
 const e=estimate(country);assert.equal(e.connectedPopulation,500000);assert.equal(e.targetPopulation,50000);assert.equal(e.subscribers,500);assert.equal(e.monthlyRevenue,5000);assert.equal(e.annualRevenue,60000);assert.equal(e.monthlyContribution,1500);assert.equal(e.monthlySurplus,-8500);assert.equal(e.breakEvenSubscribers,3334);
});
test('missing data stays unknown; zero internet use is a legitimate zero',()=>{
 assert.equal(estimate({metrics:{population:{value:1e6},internet:{value:null}}}).available,false);
 const zero=structuredClone(country);zero.metrics.internet.value=0;assert.equal(estimate(zero).subscribers,0);
});
test('SIM subscriptions never become unique users or cap penetration',()=>{
 const c=structuredClone(country);c.metrics.mobile.value=240;assert.deepEqual(estimate(c),estimate(country));
});
test('negative margins and impossible assumptions are explicit',()=>{
 const e=estimate(country,{...DEFAULT_ASSUMPTIONS,variableCost:12});assert.equal(e.monthlyContribution,-1000);assert.equal(e.breakEvenSubscribers,null);
 for(const input of [{capturePct:101},{arpu:NaN},{segmentPct:-1},{fixedCost:Infinity},{arpu:'10'}])assert.throws(()=>estimate(country,input));
});
test('mixed years warn and fractional subscriber funnel rounds down',()=>{
 const c=structuredClone(country);c.metrics.internet.year=2021;assert.match(estimate(c).warnings.join(' '),/Mixed observation years/);assert.equal(estimate(country,{segmentPct:0.03,capturePct:1}).subscribers,1);
});
