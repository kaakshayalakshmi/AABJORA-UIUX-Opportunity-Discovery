import {fetchJobicyPages} from './jobicy-feed.mjs';

const boards = {
  stripe:'Stripe', cloudflare:'Cloudflare', duolingo:'Duolingo',
  springhealth:'Spring Health', coursera:'Coursera', airbnb:'Airbnb',
  reddit:'Reddit', coinbase:'Coinbase', figma:'Figma'
};

export async function employerJobs(board, company, get = fetch) {
  const response = await get('https://boards-api.greenhouse.io/v1/boards/'+board+'/jobs?content=true',
    {signal:AbortSignal.timeout(18000)});
  if(!response.ok) throw Error(company+' unavailable');
  const {jobs} = await response.json();
  return jobs.filter(j=>j.title && /^https:\/\//i.test(j.absolute_url)).map(j=>({
    id:board+'-'+j.id, jobTitle:j.title, companyName:company, jobGeo:j.location?.name,
    jobIndustry:j.departments?.map(d=>d.name).join(', '), url:j.absolute_url,
    jobDescription:j.content, provider:'Greenhouse', updated:j.updated_at
  }));
}

export async function vacancies(){
  const sources = [fetchJobicyPages().then(r=>r.jobs), ...Object.entries(boards).map(([key,name])=>employerJobs(key,name))];
  const results = await Promise.allSettled(sources);
  const groups = results.filter(r=>r.status==='fulfilled').map(r=>r.value);
  if(!groups.length) throw Error('Sources unavailable');
  const jobs=new Map();
  for(let i=0;i<Math.max(...groups.map(g=>g.length));i++){
    for(const group of groups){
      const job=group[i];
      if(job && /^https:\/\//i.test(job.url)) jobs.set(job.url,job);
    }
  }
  return {jobs:[...jobs.values()],fetchedAt:new Date().toISOString(), unavailable:results.filter(r=>r.status==='rejected').length};
}
