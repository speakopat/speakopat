(function(root,factory){const a=factory();if(typeof module==='object'&&module.exports)module.exports=a;if(root)root.SPKFOOTBALL=a;})(typeof window!=='undefined'?window:null,function(){
 'use strict';
 const world=[
 [1930,'Uruguay','Argentina','Uruguay'],[1934,'Italy','Czechoslovakia','Italy'],[1938,'Italy','Hungary','France'],
 [1950,'Uruguay','Brazil','Brazil'],[1954,'West Germany','Hungary','Switzerland'],[1958,'Brazil','Sweden','Sweden'],
 [1962,'Brazil','Czechoslovakia','Chile'],[1966,'England','West Germany','England'],[1970,'Brazil','Italy','Mexico'],
 [1974,'West Germany','Netherlands','West Germany'],[1978,'Argentina','Netherlands','Argentina'],[1982,'Italy','West Germany','Spain'],
 [1986,'Argentina','West Germany','Mexico'],[1990,'West Germany','Argentina','Italy'],[1994,'Brazil','Italy','United States'],
 [1998,'France','Brazil','France'],[2002,'Brazil','Germany','South Korea and Japan'],[2006,'Italy','France','Germany'],
 [2010,'Spain','Netherlands','South Africa'],[2014,'Germany','Argentina','Brazil'],[2018,'France','Croatia','Russia'],[2022,'Argentina','France','Qatar']];
 const euro=[
 [1960,'Soviet Union','Yugoslavia','France'],[1964,'Spain','Soviet Union','Spain'],[1968,'Italy','Yugoslavia','Italy'],
 [1972,'West Germany','Soviet Union','Belgium'],[1976,'Czechoslovakia','West Germany','Yugoslavia'],[1980,'West Germany','Belgium','Italy'],
 [1984,'France','Spain','France'],[1988,'Netherlands','Soviet Union','West Germany'],[1992,'Denmark','Germany','Sweden'],
 [1996,'Germany','Czech Republic','England'],[2000,'France','Italy','Belgium and Netherlands'],[2004,'Greece','Portugal','Portugal'],
 [2008,'Spain','Germany','Austria and Switzerland'],[2012,'Spain','Italy','Poland and Ukraine'],[2016,'Portugal','France','France'],
 [2020,'Italy','England','multiple European countries'],[2024,'Spain','England','Germany']];
 const champions=[
 ['1992–93','Marseille','Milan'],['1993–94','Milan','Barcelona'],['1994–95','Ajax','Milan'],['1995–96','Juventus','Ajax'],
 ['1996–97','Borussia Dortmund','Juventus'],['1997–98','Real Madrid','Juventus'],['1998–99','Manchester United','Bayern Munich'],
 ['1999–2000','Real Madrid','Valencia'],['2000–01','Bayern Munich','Valencia'],['2001–02','Real Madrid','Bayer Leverkusen'],
 ['2002–03','Milan','Juventus'],['2003–04','Porto','Monaco'],['2004–05','Liverpool','Milan'],['2005–06','Barcelona','Arsenal'],
 ['2006–07','Milan','Liverpool'],['2007–08','Manchester United','Chelsea'],['2008–09','Barcelona','Manchester United'],
 ['2009–10','Inter Milan','Bayern Munich'],['2010–11','Barcelona','Manchester United'],['2011–12','Chelsea','Bayern Munich'],
 ['2012–13','Bayern Munich','Borussia Dortmund'],['2013–14','Real Madrid','Atlético Madrid'],['2014–15','Barcelona','Juventus'],
 ['2015–16','Real Madrid','Atlético Madrid'],['2016–17','Real Madrid','Juventus'],['2017–18','Real Madrid','Liverpool'],
 ['2018–19','Liverpool','Tottenham Hotspur'],['2019–20','Bayern Munich','Paris Saint-Germain'],['2020–21','Chelsea','Manchester City'],
 ['2021–22','Real Madrid','Liverpool'],['2022–23','Manchester City','Inter Milan'],['2023–24','Real Madrid','Borussia Dortmund'],
 ['2024–25','Paris Saint-Germain','Inter Milan']];
 function create(){
  const out=[];let seed=177;const rand=()=>{seed=(seed*1664525+1013904223)>>>0;return seed/4294967296;};
  function add(q,answer,pool,source){const a=[...new Set(pool)].filter(x=>x!==answer);for(let i=a.length-1;i>0;i--){const j=Math.floor(rand()*(i+1));[a[i],a[j]]=[a[j],a[i]];}if(a.length>=3)out.push([q,answer,a.slice(0,3),source]);}
  for(const [rows,title] of [[world,'FIFA Men’s World Cup'],[euro,'UEFA European Championship']]){
   const teams=rows.flatMap(r=>r.slice(1,3)),hosts=rows.map(r=>r[3]);
   for(const [year,w,runner,host] of rows){
    add('Who won the '+year+' '+title+'?',w,teams,'FIFA / UEFA historical results');
    add('Which team finished second in the '+year+' '+title+'?',runner,teams,'FIFA / UEFA historical results');
    add('Where was the '+year+' '+title+' tournament held?',host,hosts,'FIFA / UEFA historical results');
   }
  }
  const clubs=champions.flatMap(r=>r.slice(1));
  for(const [season,w,r] of champions){
   add('Which club won the UEFA Champions League in '+season+'?',w,clubs,'UEFA historical results');
   add('Which club was runner-up in the '+season+' UEFA Champions League?',r,clubs,'UEFA historical results');
  }
  return out;
 }
 return {create};
});
