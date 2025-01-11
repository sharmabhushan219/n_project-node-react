const fs = require('fs');
const path = require('path');
const { parse } = require( "csv-parse");

const habitablePlanets = [];


function isHabitablePlanet(planet){
    return planet['koi_disposition'] === 'CONFIRMED' && 
    planet['koi_insol']>0.36 && planet['koi_insol']<1.1 && planet['koi_prad']<1.6;
}
function loadPlanetsData(){
  return new Promise((resolve,reject)=>{
    fs.createReadStream(path.join(__dirname, '..','..','data', 'kk.csv'))
    .pipe(parse({
        comment:'#',
        columns:true,
    }))
    .on('data',(data)=>{
        if(isHabitablePlanet(data)){
            habitablePlanets.push(data);
        }
    
    })
    .on('error',(err)=>{
        console.log(err);
        reject(err);
    })
    .on('end',()=>{
        console.log(habitablePlanets.map((planet)=>{
            return planet['kepler_name'];
        }))
        console.log(`${habitablePlanets.length} habitable planets`);
        resolve();
});
  }); 
}

function getAllPlanets(){
    return habitablePlanets;
}
console.log(habitablePlanets)
module.exports = {
    loadPlanetsData,
    getAllPlanets
}