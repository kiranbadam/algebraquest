import { registerTemplate } from './generator';
import type { Problem } from './types';

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

function randInt(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function pick<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

function roundTo(n: number, places: number): number {
  const factor = Math.pow(10, places);
  return Math.round(n * factor) / factor;
}

const PI = Math.PI;

// ---------------------------------------------------------------------------
// 8-1: Angle Relationships
// ---------------------------------------------------------------------------

registerTemplate({
  topicId: '8-1',
  generate(level: number): Problem {
    const type = level <= 2
      ? pick(['complementary', 'supplementary'] as const)
      : pick(['complementary', 'supplementary', 'vertical'] as const);

    if (type === 'complementary') {
      const knownAngle = randInt(10, 79);
      const unknownAngle = 90 - knownAngle;

      return {
        question: `Two angles are complementary. One angle measures ${knownAngle}°. What is the measure of the other angle?`,
        correctAnswer: String(unknownAngle),
        steps: [
          {
            explanation: 'Complementary angles sum to 90°.',
            expression: `${knownAngle}° + x = 90°`,
          },
          {
            explanation: 'Subtract the known angle from 90°.',
            expression: `x = 90° - ${knownAngle}° = ${unknownAngle}°`,
          },
        ],
        hint: 'Complementary angles add up to 90°. Subtract the given angle from 90.',
        missionBrief: `Laser grid angle is ${knownAngle}°. Find the complementary angle to navigate safely!`,
        distractors: [
          String(unknownAngle + 5),
          String(180 - knownAngle),
          String(unknownAngle - 5),
        ],
      };
    } else if (type === 'supplementary') {
      const knownAngle = randInt(10, 169);
      const unknownAngle = 180 - knownAngle;

      return {
        question: `Two angles are supplementary. One angle measures ${knownAngle}°. What is the measure of the other angle?`,
        correctAnswer: String(unknownAngle),
        steps: [
          {
            explanation: 'Supplementary angles sum to 180°.',
            expression: `${knownAngle}° + x = 180°`,
          },
          {
            explanation: 'Subtract the known angle from 180°.',
            expression: `x = 180° - ${knownAngle}° = ${unknownAngle}°`,
          },
        ],
        hint: 'Supplementary angles add up to 180°. Subtract the given angle from 180.',
        missionBrief: `Security beam runs at ${knownAngle}°. Calculate its supplementary angle!`,
        distractors: [
          String(unknownAngle + 10),
          String(90 - knownAngle),
          String(unknownAngle - 10),
        ],
      };
    } else {
      // Vertical angles
      const angle1 = randInt(20, 160);
      const angle2 = 180 - angle1; // adjacent angle
      const questionAngle = pick([angle1, angle2]);
      const isVertical = Math.random() < 0.5;

      if (isVertical) {
        return {
          question: `Two lines intersect. One angle is ${angle1}°. What is the measure of the vertical angle?`,
          correctAnswer: String(angle1),
          steps: [
            {
              explanation: 'Vertical angles are congruent (equal in measure).',
              expression: `vertical angle = ${angle1}°`,
            },
          ],
          hint: 'Vertical angles are opposite each other at an intersection and are always equal.',
          missionBrief: `Two surveillance paths cross at ${angle1}°. Find the vertical angle!`,
          distractors: [
            String(180 - angle1),
            String(angle1 + 10),
            String(angle1 - 10),
          ],
        };
      } else {
        return {
          question: `Two lines intersect. One angle is ${angle1}°. What is the measure of its adjacent supplementary angle?`,
          correctAnswer: String(angle2),
          steps: [
            {
              explanation: 'Adjacent angles formed by intersecting lines are supplementary (sum to 180°).',
              expression: `${angle1}° + x = 180°`,
            },
            {
              explanation: 'Solve for x.',
              expression: `x = 180° - ${angle1}° = ${angle2}°`,
            },
          ],
          hint: 'Adjacent angles at an intersection are supplementary: they sum to 180°.',
          missionBrief: `Lines cross at ${angle1}°. What is the adjacent angle measure?`,
          distractors: [
            String(angle1),
            String(angle2 + 5),
            String(angle2 - 5),
          ],
        };
      }
    }
  },
});

// ---------------------------------------------------------------------------
// 8-2: Area of Polygons
// ---------------------------------------------------------------------------

registerTemplate({
  topicId: '8-2',
  generate(level: number): Problem {
    const shape = level <= 2
      ? pick(['rectangle', 'triangle'] as const)
      : pick(['rectangle', 'triangle', 'parallelogram', 'trapezoid'] as const);

    if (shape === 'rectangle') {
      const l = randInt(3, level * 5 + 5);
      const w = randInt(2, level * 4 + 4);
      const area = l * w;

      return {
        question: `Find the area of a rectangle with length ${l} cm and width ${w} cm.`,
        correctAnswer: String(area),
        steps: [
          { explanation: 'Area of a rectangle = length × width.', expression: `A = l × w` },
          { explanation: 'Substitute values.', expression: `A = ${l} × ${w} = ${area} cm²` },
        ],
        hint: `A = l × w = ${l} × ${w}.`,
        missionBrief: `Safehouse blueprint: ${l} cm × ${w} cm room. Find the area for the floor plan!`,
        distractors: [String(area + l), String(2 * (l + w)), String(area - w)],
      };
    } else if (shape === 'triangle') {
      const b = randInt(3, level * 5 + 5) * 2; // ensure even for clean answer
      const h = randInt(2, level * 4 + 4);
      const area = (b * h) / 2;

      return {
        question: `Find the area of a triangle with base ${b} cm and height ${h} cm.`,
        correctAnswer: String(area),
        steps: [
          { explanation: 'Area of a triangle = (1/2) × base × height.', expression: `A = (1/2) × b × h` },
          { explanation: 'Substitute values.', expression: `A = (1/2) × ${b} × ${h} = ${area} cm²` },
        ],
        hint: `A = ½ × b × h = ½ × ${b} × ${h}.`,
        missionBrief: `Triangular sensor zone: base ${b} cm, height ${h} cm. Calculate coverage area!`,
        distractors: [String(b * h), String(area + h), String(area - b / 2)],
      };
    } else if (shape === 'parallelogram') {
      const b = randInt(3, level * 5 + 5);
      const h = randInt(2, level * 4 + 4);
      const area = b * h;

      return {
        question: `Find the area of a parallelogram with base ${b} cm and height ${h} cm.`,
        correctAnswer: String(area),
        steps: [
          { explanation: 'Area of a parallelogram = base × height.', expression: `A = b × h` },
          { explanation: 'Substitute values.', expression: `A = ${b} × ${h} = ${area} cm²` },
        ],
        hint: `A = b × h. Use the perpendicular height, not the slant side.`,
        missionBrief: `Parallelogram patrol zone: base ${b} cm, height ${h} cm. Find the area!`,
        distractors: [String(area + b), String((b * h) / 2), String(area - h)],
      };
    } else {
      // Trapezoid: A = (b1 + b2)/2 * h
      const b1 = randInt(3, level * 4 + 3);
      const b2 = randInt(3, level * 4 + 3);
      const h = randInt(2, level * 3 + 3);
      const area = ((b1 + b2) / 2) * h;

      return {
        question: `Find the area of a trapezoid with parallel sides ${b1} cm and ${b2} cm, and height ${h} cm.`,
        correctAnswer: String(area),
        steps: [
          { explanation: 'Area of a trapezoid = ½ × (b₁ + b₂) × h.', expression: `A = (1/2) × (b₁ + b₂) × h` },
          { explanation: 'Substitute values.', expression: `A = (1/2) × (${b1} + ${b2}) × ${h} = (1/2) × ${b1 + b2} × ${h} = ${area} cm²` },
        ],
        hint: `A = ½(b₁ + b₂)h. Add the two parallel sides first.`,
        missionBrief: `Trapezoid sector has bases ${b1} and ${b2} cm, height ${h} cm. Calculate the area!`,
        distractors: [String(area + h), String((b1 + b2) * h), String(area - b1)],
      };
    }
  },
});

// ---------------------------------------------------------------------------
// 8-3: Circles (Circumference and Area)
// ---------------------------------------------------------------------------

registerTemplate({
  topicId: '8-3',
  generate(level: number): Problem {
    const type = pick(['circumference', 'area'] as const);
    const r = randInt(1, level * 4 + 3);
    const d = r * 2;

    if (type === 'circumference') {
      const useRadius = Math.random() < 0.5;
      const exact = useRadius ? `${2 * r}π` : `${d}π`;
      const approx = roundTo(2 * PI * r, 2);

      return {
        question: `Find the circumference of a circle with ${useRadius ? `radius ${r}` : `diameter ${d}`} cm. Use π ≈ 3.14.`,
        correctAnswer: String(roundTo(2 * 3.14 * r, 2)),
        steps: [
          {
            explanation: 'Circumference formula: C = 2πr (or C = πd).',
            expression: `C = 2 × 3.14 × ${r}`,
          },
          {
            explanation: 'Calculate.',
            expression: `C ≈ ${roundTo(2 * 3.14 * r, 2)} cm`,
          },
        ],
        hint: `C = 2πr = 2 × 3.14 × ${r}.`,
        missionBrief: `Circular perimeter sensor: ${useRadius ? `radius ${r}` : `diameter ${d}`} cm. Find the circumference!`,
        distractors: [
          String(roundTo(3.14 * r, 2)),
          String(roundTo(3.14 * r * r, 2)),
          String(roundTo(2 * 3.14 * r + 1, 2)),
        ],
      };
    } else {
      const area = roundTo(3.14 * r * r, 2);

      return {
        question: `Find the area of a circle with radius ${r} cm. Use π ≈ 3.14.`,
        correctAnswer: String(area),
        steps: [
          {
            explanation: 'Area formula: A = πr².',
            expression: `A = 3.14 × ${r}²`,
          },
          {
            explanation: 'Calculate.',
            expression: `A = 3.14 × ${r * r} = ${area} cm²`,
          },
        ],
        hint: `A = πr² = 3.14 × ${r}² = 3.14 × ${r * r}.`,
        missionBrief: `Circular surveillance zone: radius ${r} cm. Calculate the coverage area!`,
        distractors: [
          String(roundTo(2 * 3.14 * r, 2)),
          String(roundTo(3.14 * r, 2)),
          String(roundTo(3.14 * r * r + 10, 2)),
        ],
      };
    }
  },
});

// ---------------------------------------------------------------------------
// 8-4: Surface Area & Volume (Prisms and Pyramids)
// ---------------------------------------------------------------------------

registerTemplate({
  topicId: '8-4',
  generate(level: number): Problem {
    const type = level <= 3
      ? pick(['rectPrismSA', 'rectPrismV'] as const)
      : pick(['rectPrismSA', 'rectPrismV', 'triangularPrismV', 'squarePyramidV'] as const);

    if (type === 'rectPrismSA') {
      const l = randInt(2, level * 3 + 3);
      const w = randInt(2, level * 3 + 3);
      const h = randInt(2, level * 3 + 3);
      const sa = 2 * (l * w + l * h + w * h);

      return {
        question: `Find the surface area of a rectangular prism with length ${l} cm, width ${w} cm, and height ${h} cm.`,
        correctAnswer: String(sa),
        steps: [
          { explanation: 'Surface area = 2(lw + lh + wh).', expression: `SA = 2(lw + lh + wh)` },
          { explanation: 'Substitute values.', expression: `SA = 2(${l}×${w} + ${l}×${h} + ${w}×${h})` },
          { explanation: 'Calculate each face pair.', expression: `SA = 2(${l * w} + ${l * h} + ${w * h}) = 2 × ${l * w + l * h + w * h} = ${sa} cm²` },
        ],
        hint: `SA = 2(lw + lh + wh) = 2(${l}×${w} + ${l}×${h} + ${w}×${h}).`,
        missionBrief: `Package dimensions: ${l}×${w}×${h} cm. Calculate the surface area to wrap it!`,
        distractors: [String(sa + l * 2), String(l * w * h), String(sa - w * 2)],
      };
    } else if (type === 'rectPrismV') {
      const l = randInt(2, level * 3 + 3);
      const w = randInt(2, level * 3 + 3);
      const h = randInt(2, level * 3 + 3);
      const v = l * w * h;

      return {
        question: `Find the volume of a rectangular prism with length ${l} cm, width ${w} cm, and height ${h} cm.`,
        correctAnswer: String(v),
        steps: [
          { explanation: 'Volume = length × width × height.', expression: `V = l × w × h` },
          { explanation: 'Substitute values.', expression: `V = ${l} × ${w} × ${h} = ${v} cm³` },
        ],
        hint: `V = l × w × h = ${l} × ${w} × ${h}.`,
        missionBrief: `Container capacity: ${l}×${w}×${h} cm box. Find the volume!`,
        distractors: [String(v + l * w), String(2 * (l * w + l * h + w * h)), String(v - w * h)],
      };
    } else if (type === 'triangularPrismV') {
      const b = randInt(3, level * 3 + 3) * 2; // even base
      const triH = randInt(2, level * 3 + 3);
      const length = randInt(3, level * 4 + 4);
      const baseArea = (b * triH) / 2;
      const v = baseArea * length;

      return {
        question: `Find the volume of a triangular prism. The triangular base has base ${b} cm and height ${triH} cm. The prism length is ${length} cm.`,
        correctAnswer: String(v),
        steps: [
          { explanation: 'Find the area of the triangular base.', expression: `Base area = (1/2) × ${b} × ${triH} = ${baseArea} cm²` },
          { explanation: 'Multiply base area by the prism length.', expression: `V = ${baseArea} × ${length} = ${v} cm³` },
        ],
        hint: `V = (base area) × length = ½ × ${b} × ${triH} × ${length}.`,
        missionBrief: `Triangular prism container: base ${b}×${triH}, length ${length}. Calculate the volume!`,
        distractors: [String(v + length), String(b * triH * length), String(v - baseArea)],
      };
    } else {
      // Square pyramid V = (1/3) * base_area * h
      const side = randInt(3, level * 3 + 3);
      const h = randInt(3, level * 4 + 4);
      const baseArea = side * side;
      const v = roundTo((baseArea * h) / 3, 2);

      return {
        question: `Find the volume of a square pyramid with base side ${side} cm and height ${h} cm.`,
        correctAnswer: String(v),
        steps: [
          { explanation: 'Volume of a pyramid = (1/3) × base area × height.', expression: `V = (1/3) × s² × h` },
          { explanation: 'Calculate base area.', expression: `s² = ${side}² = ${baseArea} cm²` },
          { explanation: 'Compute volume.', expression: `V = (1/3) × ${baseArea} × ${h} = ${v} cm³` },
        ],
        hint: `V = ⅓ × s² × h = ⅓ × ${baseArea} × ${h}.`,
        missionBrief: `Pyramid structure: base ${side} cm, height ${h} cm. Compute the volume!`,
        distractors: [String(roundTo(v * 3, 2)), String(roundTo(v + h, 2)), String(roundTo(v - side, 2))],
      };
    }
  },
});

// ---------------------------------------------------------------------------
// 8-5: Cross-Sections
// ---------------------------------------------------------------------------

registerTemplate({
  topicId: '8-5',
  generate(level: number): Problem {
    const scenarios = [
      {
        shape: 'cube',
        cut: 'parallel to a face',
        result: 'square',
        explanation: 'Cutting a cube parallel to one of its faces produces a square cross-section.',
      },
      {
        shape: 'rectangular prism',
        cut: 'parallel to the base',
        result: 'rectangle',
        explanation: 'Cutting a rectangular prism parallel to the base produces a rectangular cross-section.',
      },
      {
        shape: 'rectangular prism',
        cut: 'perpendicular to the base through the center',
        result: 'rectangle',
        explanation: 'Cutting a rectangular prism perpendicular to the base produces a rectangular cross-section.',
      },
      {
        shape: 'cylinder',
        cut: 'parallel to the base',
        result: 'circle',
        explanation: 'Cutting a cylinder parallel to its circular base produces a circular cross-section.',
      },
      {
        shape: 'cylinder',
        cut: 'perpendicular to the base through the axis',
        result: 'rectangle',
        explanation: 'Cutting a cylinder perpendicular to its base through the center produces a rectangular cross-section.',
      },
      {
        shape: 'cone',
        cut: 'parallel to the base',
        result: 'circle',
        explanation: 'Cutting a cone parallel to its circular base produces a circular cross-section (smaller than the base).',
      },
      {
        shape: 'sphere',
        cut: 'through the center',
        result: 'circle',
        explanation: 'Any cross-section of a sphere is a circle. The largest circle passes through the center.',
      },
      {
        shape: 'square pyramid',
        cut: 'parallel to the base',
        result: 'square',
        explanation: 'Cutting a square pyramid parallel to its base produces a square cross-section.',
      },
    ];

    // Higher levels get less obvious shapes
    const pool = level <= 2 ? scenarios.slice(0, 4) : scenarios;
    const scenario = pick(pool);

    return {
      question: `What shape is the cross-section when a ${scenario.shape} is cut ${scenario.cut}?`,
      correctAnswer: scenario.result,
      steps: [
        {
          explanation: scenario.explanation,
          expression: `Cross-section = ${scenario.result}`,
        },
      ],
      hint: `Imagine slicing through the ${scenario.shape} ${scenario.cut} and look at the face you expose.`,
      missionBrief: `Blueprint analysis: a ${scenario.shape} is sliced ${scenario.cut}. Identify the cross-section shape!`,
      distractors: [
        pick(['triangle', 'circle', 'square', 'rectangle', 'hexagon'].filter((s) => s !== scenario.result)),
        pick(['triangle', 'circle', 'square', 'rectangle', 'hexagon'].filter((s) => s !== scenario.result)),
        pick(['triangle', 'oval', 'pentagon', 'trapezoid'].filter((s) => s !== scenario.result)),
      ],
    };
  },
});
