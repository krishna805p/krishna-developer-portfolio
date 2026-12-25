import { ScrollVelocity } from './reactbits/ScrollVelocity';

const TECH_ROW_1 =
  'Python · React · JavaScript · FastAPI · Machine Learning · Gemini · MySQL · Streamlit · LangChain · Computer Vision · GitHub · Tailwind CSS';
const TECH_ROW_2 =
  'LangChain · ChromaDB · Scikit-learn · FastAPI · RetinaFace · MobileFaceNet · React · Python · Vite · MySQL · Gemini · Tailwind CSS';

export default function TechShowcase() {
  return (
    <div className="w-full overflow-hidden py-6 space-y-3 select-none" aria-label="Technology stack showcase">
      <ScrollVelocity
        texts={[TECH_ROW_1, TECH_ROW_2]}
        velocity={34}
        damping={50}
        stiffness={400}
        numCopies={4}
        velocityMapping={{ input: [0, 1000], output: [0, 3] }}
        separator=" · "
        fadeEdges={true}
        pauseOnHover={true}
        className="font-display text-xl sm:text-2xl lg:text-3xl font-semibold tracking-tight text-[#F5F3FF]/70 hover:text-[#F5F3FF] transition-colors"
      />
    </div>
  );
}
