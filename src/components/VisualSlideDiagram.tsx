import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import type { SlideDiagramSpec, VisualDiagramKind } from '../types/lecture';
import {
  ScienceDiagramSvg,
  type ScienceDiagramKind,
} from './diagrams/ScienceDiagramsSvg';
import {
  CultureHistoryDiagramSvg,
  type CultureHistoryDiagramKind,
} from './diagrams/CultureHistoryDiagramsSvg';
import {
  EconGeoPolityDiagramSvg,
  type EconGeoPolityDiagramKind,
} from './diagrams/EconGeoPolityDiagramsSvg';

const SCIENCE_KINDS = new Set<VisualDiagramKind>([
  'matter-states',
  'atom-structure',
  'ph-scale',
  'cell-organelles',
  'human-heart',
  'digestive-tract',
  'nephron-kidney',
  'plant-vascular',
  'genetics-mendel',
]);

const CULTURE_HISTORY_KINDS = new Set<VisualDiagramKind>([
  'music-gharana-map',
  'classical-dances-india',
  'paintings-india-map',
  'temple-architecture',
  'revolt-1857-map',
  'gandhi-satyagraha-timeline',
  'congress-sessions-map',
  'social-reformers-tree',
  'european-factories-map',
  'bhakti-sufi-map',
  'mughal-timeline',
  'delhi-sultanate-dynasties',
  'gupta-golden-age',
  'sangam-post-mauryan',
  'mauryan-buddhism-jainism',
  'ivc-vedic-map',
]);

function renderDomainSvg(kind: VisualDiagramKind) {
  if (SCIENCE_KINDS.has(kind)) {
    return <ScienceDiagramSvg kind={kind as ScienceDiagramKind} />;
  }
  if (CULTURE_HISTORY_KINDS.has(kind)) {
    return <CultureHistoryDiagramSvg kind={kind as CultureHistoryDiagramKind} />;
  }
  return <EconGeoPolityDiagramSvg kind={kind as EconGeoPolityDiagramKind} />;
}

interface VisualSlideDiagramProps {
  spec: SlideDiagramSpec;
}

export function VisualSlideDiagram({ spec }: VisualSlideDiagramProps) {
  const [selectedHighlight, setSelectedHighlight] = useState<number>(0);
  const highlights = spec.highlights ?? [];
  const safeHighlightIndex =
    highlights.length > 0 ? Math.min(selectedHighlight, highlights.length - 1) : 0;

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.98 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
      className="space-y-4"
    >
      <div className="clay-inset p-3 sm:p-4 overflow-hidden">
        {renderDomainSvg(spec.kind)}
      </div>

      <p className="font-hindi text-xs sm:text-sm font-semibold text-[#5B3343] text-center">
        {spec.caption}
      </p>

      {highlights.length > 0 && (
        <div className="space-y-2.5">
          <div className="flex flex-wrap gap-2">
            {highlights.map((item, idx) => {
              const active = safeHighlightIndex === idx;
              return (
                <motion.button
                  key={idx}
                  type="button"
                  whileHover={{ scale: 1.04 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setSelectedHighlight(idx)}
                  className={`px-3.5 py-2 text-xs font-bold font-hindi text-left transition-colors cursor-pointer ${
                    active ? 'clay-btn-primary' : 'clay-btn-soft text-[#5B3343]'
                  }`}
                >
                  {idx + 1}. {item.split(':')[0]}
                </motion.button>
              );
            })}
          </div>
          <AnimatePresence mode="wait">
            {highlights[safeHighlightIndex] && (
              <motion.div
                key={safeHighlightIndex}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.2 }}
                className="clay-inset px-4 py-3 font-hindi text-sm font-medium text-[#331722]"
              >
                {highlights[safeHighlightIndex]}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      )}
    </motion.div>
  );
}
