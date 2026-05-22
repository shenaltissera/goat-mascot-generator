import React, { useMemo, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { Download, Shuffle, Sparkles } from 'lucide-react';
import { toPng } from 'html-to-image';
import './styles.css';

const config = {
  backgrounds: ['blue-gradient', 'mountain-badge', 'yellow-pop', 'clean-white'],
  coat: ['golden', 'cream', 'caramel'],
  horns: ['classic', 'tall', 'small'],
  ears: ['floppy', 'short', 'perk'],
  eyes: ['default', 'sparkle', 'happy'],
  mouth: ['smile', 'cheeky', 'tiny'],
  beard: ['classic', 'goatee', 'none'],
  tail: ['short', 'curly'],
  accessories: ['none', 'bell', 'sunglasses', 'stars'],
};

const pretty = (text) => text.replaceAll('-', ' ').replace(/\b\w/g, (c) => c.toUpperCase());
const asset = (folder, name) => `/goat/${folder}/${name}.svg`;
const randomFrom = (items) => items[Math.floor(Math.random() * items.length)];
const randomGoat = () => Object.fromEntries(Object.entries(config).map(([k, v]) => [k, randomFrom(v)]));
const initial = {
  backgrounds: 'blue-gradient', coat: 'golden', horns: 'classic', ears: 'floppy',
  eyes: 'default', mouth: 'smile', beard: 'classic', tail: 'short', accessories: 'none',
};

function GoatPreview({ goat, previewRef }) {
  const layers = useMemo(() => [
    asset('backgrounds', goat.backgrounds),
    asset('tail', goat.tail),
    asset('body', goat.coat),
    asset('horns', goat.horns),
    asset('body', `head-${goat.coat}`),
    asset('ears', goat.ears),
    asset('eyes', goat.eyes),
    asset('mouth', goat.mouth),
    asset('beard', goat.beard),
    asset('accessories', goat.accessories),
  ], [goat]);

  return (
    <div className="preview-card">
      <div className="goat-stage" ref={previewRef}>
        {layers.map((src, i) => <img key={`${src}-${i}`} src={src} className="layer" draggable="false" />)}
      </div>
    </div>
  );
}

function ControlGroup({ name, options, selected, onPick }) {
  return (
    <section className="control-group">
      <h3>{pretty(name)}</h3>
      <div className="chips">
        {options.map((option) => (
          <button key={option} className={selected === option ? 'chip active' : 'chip'} onClick={() => onPick(name, option)}>
            {pretty(option)}
          </button>
        ))}
      </div>
    </section>
  );
}

function App() {
  const [goat, setGoat] = useState(initial);
  const previewRef = useRef(null);

  const update = (category, value) => setGoat((old) => ({ ...old, [category]: value }));
  const surprise = () => setGoat(randomGoat());
  const download = async () => {
    if (!previewRef.current) return;
    const dataUrl = await toPng(previewRef.current, { cacheBust: true, pixelRatio: 2, backgroundColor: '#0c6af2' });
    const link = document.createElement('a');
    link.download = `goat-mascot-${Date.now()}.png`;
    link.href = dataUrl;
    link.click();
  };

  return (
    <main className="app">
      <section className="hero">
        <div>
          <p className="eyebrow"><Sparkles size={16}/> Trendy mascot builder</p>
          <h1>Goat Mascot Generator</h1>
          <p className="subtitle">A React avatar generator inspired by the alpaca project, rebuilt with layered goat assets, randomized traits, and PNG download.</p>
          <div className="actions">
            <button className="primary" onClick={surprise}><Shuffle size={18}/> Random Goat</button>
            <button className="secondary" onClick={download}><Download size={18}/> Download PNG</button>
          </div>
        </div>
        <GoatPreview goat={goat} previewRef={previewRef} />
      </section>

      <section className="builder">
        {Object.entries(config).map(([name, options]) => (
          <ControlGroup key={name} name={name} options={options} selected={goat[name]} onPick={update} />
        ))}
      </section>
    </main>
  );
}

createRoot(document.getElementById('root')).render(<App />);
