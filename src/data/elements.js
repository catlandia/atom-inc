// Accurate atomic data for elements
export const elements = {
  H: {
    name: 'Hydrogen',
    symbol: 'H',
    atomicNumber: 1,
    atomicMass: 1.008,
    electrons: 1,
    shells: [1],
    color: '#FFFFFF',
    nucleusColor: '#FF6B6B'
  },
  He: {
    name: 'Helium',
    symbol: 'He',
    atomicNumber: 2,
    atomicMass: 4.003,
    electrons: 2,
    shells: [2],
    color: '#D9FFFF',
    nucleusColor: '#FF8787'
  },
  Li: {
    name: 'Lithium',
    symbol: 'Li',
    atomicNumber: 3,
    atomicMass: 6.941,
    electrons: 3,
    shells: [2, 1],
    color: '#CC80FF',
    nucleusColor: '#FFA94D'
  },
  C: {
    name: 'Carbon',
    symbol: 'C',
    atomicNumber: 6,
    atomicMass: 12.011,
    electrons: 6,
    shells: [2, 4],
    color: '#909090',
    nucleusColor: '#FFD93D'
  },
  N: {
    name: 'Nitrogen',
    symbol: 'N',
    atomicNumber: 7,
    atomicMass: 14.007,
    electrons: 7,
    shells: [2, 5],
    color: '#3050F8',
    nucleusColor: '#6BCF7F'
  },
  O: {
    name: 'Oxygen',
    symbol: 'O',
    atomicNumber: 8,
    atomicMass: 15.999,
    electrons: 8,
    shells: [2, 6],
    color: '#FF0D0D',
    nucleusColor: '#4ECDC4'
  },
  Ne: {
    name: 'Neon',
    symbol: 'Ne',
    atomicNumber: 10,
    atomicMass: 20.180,
    electrons: 10,
    shells: [2, 8],
    color: '#B3E5FC',
    nucleusColor: '#FF6B9D'
  },
  Na: {
    name: 'Sodium',
    symbol: 'Na',
    atomicNumber: 11,
    atomicMass: 22.990,
    electrons: 11,
    shells: [2, 8, 1],
    color: '#AB5CF2',
    nucleusColor: '#FFA94D'
  },
  Al: {
    name: 'Aluminum',
    symbol: 'Al',
    atomicNumber: 13,
    atomicMass: 26.982,
    electrons: 13,
    shells: [2, 8, 3],
    color: '#BFA6A6',
    nucleusColor: '#A8DADC'
  },
  Ar: {
    name: 'Argon',
    symbol: 'Ar',
    atomicNumber: 18,
    atomicMass: 39.948,
    electrons: 18,
    shells: [2, 8, 8],
    color: '#80D4FF',
    nucleusColor: '#E63946'
  }
};

export const getElementBySymbol = (symbol) => elements[symbol];

export const getAllElements = () => Object.values(elements);
