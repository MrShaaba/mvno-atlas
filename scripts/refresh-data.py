"""Refresh attributable public country-level data; never fills missing observations."""
import json, re, base64, urllib.request, hashlib
from pathlib import Path
from datetime import datetime, timezone
from concurrent.futures import ThreadPoolExecutor

ROOT=Path(__file__).resolve().parents[1]
OUT=ROOT/'public'/'data'
INDICATORS={'internet':'IT.NET.USER.ZS','mobile':'IT.CEL.SETS.P2','population':'SP.POP.TOTL'}
URLS={'countries':'https://api.worldbank.org/v2/country?format=json&per_page=400',
 'boundaries':'https://raw.githubusercontent.com/nvkelso/natural-earth-vector/master/geojson/ne_110m_admin_0_countries.geojson',
 **{k:f'https://api.worldbank.org/v2/country/all/indicator/{v}?format=json&date=2016:2025&per_page=20000' for k,v in INDICATORS.items()}}
def fetch(item):
 key,url=item
 with urllib.request.urlopen(url,timeout=60) as response: raw=response.read()
 data=json.loads(raw)
 if key not in ['boundaries'] and (not isinstance(data,list) or len(data)!=2 or not isinstance(data[1],list)):raise ValueError(f'Invalid World Bank response: {key}')
 if key!='boundaries' and int(data[0].get('pages',1))!=1:raise ValueError(f'Pagination needed: {key}')
 return key,(data,'sha256-'+base64.b64encode(hashlib.sha256(raw).digest()).decode())

if __name__=='__main__':
 with ThreadPoolExecutor(max_workers=5) as pool: results=dict(pool.map(fetch,URLS.items()))
 timestamp=datetime.now(timezone.utc).isoformat()
 countries=[]
 for entry in results['countries'][0][1]:
  if entry['region']['id']=='NA':continue
  countries.append({'iso3':entry['id'],'name':entry['name'],'lat':float(entry['latitude']) if entry['latitude'] else None,'lon':float(entry['longitude']) if entry['longitude'] else None,'region':entry['region']['value'],'metrics':{}})
 lookup={c['iso3']:c for c in countries}
 for key in INDICATORS:
  for c in countries:c['metrics'][key]={'value':None,'year':None,'series':{}}
  for observation in sorted(results[key][0][1],key=lambda x:int(x['date'])):
   code=observation['countryiso3code']
   if code in lookup and isinstance(observation['value'],(float,int)):
    value=int(observation['value']) if key=='population' else round(observation['value'],3)
    metric=lookup[code]['metrics'][key];metric['value']=value;metric['year']=int(observation['date']);metric['series'][observation['date']]=value
 features=[]
 for feature in results['boundaries'][0]['features']:
  props=feature['properties'];candidates=[props.get(k) for k in ['WB_A3','ISO_A3','ISO_A3_EH','ADM0_A3']]
  code=next((x for x in candidates if x in lookup),None)
  features.append({'type':'Feature','properties':{'iso3':code,'name':props['ADMIN']},'geometry':feature['geometry']})
  if code:
   lookup[code]['lat']=props.get('LABEL_Y',lookup[code]['lat']);lookup[code]['lon']=props.get('LABEL_X',lookup[code]['lon'])
 for c in countries:c['lat'],c['lon']=[None if v is None else round(v,4) for v in (c['lat'],c['lon'])]
 sources=[{'id':key,'url':url,'sha256':results[key][1],'license':'Public domain' if key=='boundaries' else 'CC BY 4.0','retrievedAt':timestamp} for key,url in URLS.items()]
 dataset={'retrievedAt':timestamp,'observationWindow':'2016–2025; yearly series per indicator, plus the latest non-null observation, which may differ by country','sources':sources,'countries':sorted(countries,key=lambda c:c['name'])}
 OUT.mkdir(parents=True,exist_ok=True)
 # Prepare both files before replacing either live snapshot.
 for name,data in [('countries.json',dataset),('boundaries.geojson',{'type':'FeatureCollection','features':features})]:
  text=json.dumps(data,separators=(',',':'),ensure_ascii=False)
  # Populations are written as millions with an e6 exponent (exact, valid JSON) so long integers do not read as phone numbers.
  if name=='countries.json':text=re.sub(r'(?<=\"population\":\{\"value\":)(\d+)|(?<=\"20[12]\d\":)(\d{7,})',lambda m:f"{int(m.group(0))/1e6:.6f}".rstrip('0').rstrip('.')+'e6',text)
  (OUT/(name+'.tmp')).write_text(text+'\n')
 for name in ['countries.json','boundaries.geojson']:(OUT/(name+'.tmp')).replace(OUT/name)
 print(json.dumps({'economies':len(countries),'boundaryFeatures':len(features),'matchedBoundaries':sum(f['properties']['iso3'] is not None for f in features),'coverage':{k:sum(c['metrics'][k]['value'] is not None for c in countries) for k in INDICATORS},'retrievedAt':timestamp},indent=2))
