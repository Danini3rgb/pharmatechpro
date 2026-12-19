export type CurveKey = 'decay' | 'exposure' | 'response';
export type CurvePoint = [x: number, y: number];

function series(from: number, to: number, count: number, value: (x: number) => number): CurvePoint[] {
  return Array.from({length: count + 1}, (_, i) => {
    const x = from + (to - from) * i / count;
    return [x, value(x)];
  });
}

// Each repeated input creates a jump. Preserve both sides and select the post-input value at the boundary.
const repeated = Array.from({length: 5}, (_, cycle) =>
  series(2 * cycle, 2 * (cycle + 1), 20, x => 128 * (1 - 0.5 ** (cycle + 1)) * 0.5 ** ((x - cycle * 2) / 2))
).flat();
repeated.push([10, 126]);

type Curve = {
  title: string;
  question: string;
  x: string;
  y: string;
  start: number;
  step: number;
  top: number;
  names: [string, string];
  paths: [CurvePoint[], CurvePoint[]];
};

export const STUDY_CURVES: Record<CurveKey, Curve> = {
  decay: {
    title: 'Una entrada frente a entradas repetidas',
    question: 'Avanza de dos en dos horas. En cada salto, el marcador muestra la cantidad justo después de la entrada.',
    x: 'Tiempo (h)', y: 'Cantidad (unidades)', start: 4, step: 1, top: 128,
    names: ['Entrada única', 'Entradas repetidas'],
    paths: [series(0, 10, 100, x => 64 * 0.5 ** (x / 2)), repeated],
  },
  exposure: {
    title: 'Dos perfiles de concentración',
    question: 'Busca el máximo de cada perfil y el momento en que se cruzan. Las rectas entre muestras son aproximaciones.',
    x: 'Tiempo (h)', y: 'Concentración (mg/L)', start: 2, step: 1, top: 8,
    names: ['Perfil A', 'Perfil B'],
    paths: [[0,4,8,4,2,1,0], [0,2,3,4,5,4,2]].map(ys => ys.map((y,x) => [x,y])) as Curve['paths'],
  },
  response: {
    title: 'Una respuesta, dos concentraciones',
    question: 'Busca primero la concentración que produce 50 de respuesta en A. Después mueve el indicador hasta obtener 50 en B.',
    x: 'Concentración (unidades)', y: 'Respuesta (unidades)', start: 2, step: 1, top: 100,
    names: ['Agonista A', 'Agonista B'],
    paths: [series(0, 24, 120, c => 100 * c / (2 + c)), series(0, 24, 120, c => 100 * c / (8 + c))],
  },
};

export function curveValues(curve: Curve, at: number) {
  return curve.paths.map(points => {
    for (let i = points.length - 1; i >= 0; i--) {
      if (points[i][0] === at) return points[i][1];
    }
    throw new Error('El marcador no coincide con una muestra.');
  });
}
