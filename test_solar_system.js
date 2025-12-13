// Quick test to verify solar system data calculations
const G = 0.5;

const SOLAR_SYSTEM_DATA = [
    { name: 'Sun', type: 'star', parent: null, mass: 1.989e30, radius: 696000, semiMajorAxis: 0, orbitalPeriod: 0, color: '#FFD700' },
    { name: 'Mercury', type: 'planet', parent: 'Sun', mass: 3.301e23, radius: 2439.7, semiMajorAxis: 57.91e6, orbitalPeriod: 88, color: '#8C7853' },
    { name: 'Venus', type: 'planet', parent: 'Sun', mass: 4.867e24, radius: 6051.8, semiMajorAxis: 108.2e6, orbitalPeriod: 225, color: '#FFC649' },
    { name: 'Earth', type: 'planet', parent: 'Sun', mass: 5.972e24, radius: 6371, semiMajorAxis: 149.6e6, orbitalPeriod: 365.25, color: '#4A90E2' },
    { name: 'Mars', type: 'planet', parent: 'Sun', mass: 6.417e23, radius: 3389.5, semiMajorAxis: 227.9e6, orbitalPeriod: 687, color: '#E27B58' },
    { name: 'Jupiter', type: 'planet', parent: 'Sun', mass: 1.898e27, radius: 69911, semiMajorAxis: 778.5e6, orbitalPeriod: 4333, color: '#C88B3A' }
];

function massToSim(realMass) {
    const sunMass = 1.989e30;
    const normalizedMass = realMass / sunMass;
    return Math.pow(normalizedMass, 0.5) * 300;
}

function distanceToSim(realDistance) {
    const AU = 149.6e6;
    const distanceInAU = realDistance / AU;
    
    if (distanceInAU === 0) return 0;
    
    if (distanceInAU <= 2) {
        return distanceInAU * 70 + 60;
    } else {
        return Math.log(distanceInAU + 1) * 90 + 80;
    }
}

console.log('Solar System Simulation Test\n');
console.log('Screen center assumed at (960, 540) - typical 1920x1080 display\n');

const centerX = 960;
const centerY = 540;
const bodyMap = {};

SOLAR_SYSTEM_DATA.forEach(bodyData => {
    const simMass = massToSim(bodyData.mass);
    const baseRadius = Math.sqrt(simMass) * 2;
    let displayRadius;
    
    if (bodyData.type === 'star') {
        displayRadius = Math.max(baseRadius, 20);
    } else if (bodyData.type === 'planet') {
        displayRadius = Math.max(baseRadius, 5);
    } else {
        displayRadius = baseRadius;
    }
    
    if (!bodyData.parent) {
        console.log(`${bodyData.name}:`);
        console.log(`  Position: (${centerX}, ${centerY})`);
        console.log(`  Sim Mass: ${simMass.toFixed(2)}`);
        console.log(`  Display Radius: ${displayRadius.toFixed(2)} pixels`);
        bodyMap[bodyData.name] = { x: centerX, y: centerY, mass: simMass };
    } else {
        const simDistance = distanceToSim(bodyData.semiMajorAxis);
        const parentBody = bodyMap[bodyData.parent];
        
        console.log(`\n${bodyData.name}:`);
        console.log(`  Real Distance: ${(bodyData.semiMajorAxis / 149.6e6).toFixed(2)} AU`);
        console.log(`  Sim Distance: ${simDistance.toFixed(2)} pixels`);
        console.log(`  Position: (~${(parentBody.x + simDistance).toFixed(0)}, ${parentBody.y}) [varies by angle]`);
        console.log(`  Sim Mass: ${simMass.toFixed(2)}`);
        console.log(`  Display Radius: ${displayRadius.toFixed(2)} pixels`);
        
        const velocity = Math.sqrt(G * parentBody.mass / simDistance);
        console.log(`  Orbital Velocity: ${velocity.toFixed(2)} pixels/frame`);
    }
});
