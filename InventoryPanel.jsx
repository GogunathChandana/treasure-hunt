import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Backpack,
  FileSearch,
  Map,
  KeyRound,
  Search,
  CreditCard,
  Gem,
  Scroll,
  Wine,
  Package,
} from 'lucide-react';

const ICON_MAP = {
  Map,
  KeyRound,
  Search,
  CreditCard,
  Gem,
  Scroll,
  Wine,
  Package,
};

export default function InventoryPanel({ inventory, clues }) {
  return (
    <aside style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
      {/* Inventory Card */}
      <div className="glass-card" style={{ padding: '1.1rem' }}>
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            marginBottom: '0.85rem',
          }}
        >
          <h3
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem',
              fontSize: '1rem',
              fontWeight: 700,
              color: '#fde047',
            }}
          >
            <Backpack size={18} />
            Inventory
          </h3>
          <span
            style={{
              fontSize: '0.75rem',
              padding: '0.18rem 0.55rem',
              borderRadius: '999px',
              background: 'rgba(168, 85, 247, 0.25)',
              color: '#e9d5ff',
              fontWeight: 700,
            }}
          >
            {inventory.length} items
          </span>
        </div>

        {inventory.length === 0 ? (
          <p style={{ fontSize: '0.85rem', color: '#94a3b8', lineHeight: 1.5 }}>
            No items collected yet. Explore the scene to uncover hidden objects and key relics!
          </p>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
            <AnimatePresence>
              {inventory.map((item) => {
                const IconComp = ICON_MAP[item.icon] || Gem;
                return (
                  <motion.div
                    key={item.id}
                    initial={{ opacity: 0, x: 14 }}
                    animate={{ opacity: 1, x: 0 }}
                    style={{
                      display: 'flex',
                      alignItems: 'flex-start',
                      gap: '0.65rem',
                      padding: '0.6rem 0.75rem',
                      borderRadius: '12px',
                      background: 'rgba(15, 23, 42, 0.6)',
                      border: '1px solid rgba(34, 211, 238, 0.28)',
                    }}
                  >
                    <div
                      style={{
                        padding: '0.4rem',
                        borderRadius: '9px',
                        background: 'rgba(251, 191, 36, 0.18)',
                        color: '#fde047',
                        flexShrink: 0,
                      }}
                    >
                      <IconComp size={16} />
                    </div>
                    <div>
                      <div style={{ fontSize: '0.86rem', fontWeight: 700, color: '#f8fafc' }}>
                        {item.name}
                      </div>
                      <div style={{ fontSize: '0.75rem', color: '#94a3b8', marginTop: '0.15rem' }}>
                        {item.description}
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </div>
        )}
      </div>

      {/* Detective Clue Log */}
      <div className="glass-card" style={{ padding: '1.1rem' }}>
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            marginBottom: '0.85rem',
          }}
        >
          <h3
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem',
              fontSize: '1rem',
              fontWeight: 700,
              color: '#22d3ee',
            }}
          >
            <FileSearch size={18} />
            Vault Clues
          </h3>
          <span
            style={{
              fontSize: '0.75rem',
              padding: '0.18rem 0.55rem',
              borderRadius: '999px',
              background: 'rgba(6, 182, 212, 0.2)',
              color: '#a5f3fc',
              fontWeight: 700,
            }}
          >
            {clues.length} / 4 Digits
          </span>
        </div>

        {clues.length === 0 ? (
          <p style={{ fontSize: '0.85rem', color: '#94a3b8', lineHeight: 1.5 }}>
            Complete levels to record secret vault digits for the final treasure chest.
          </p>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
            {clues.map((clue) => (
              <motion.div
                key={clue.level}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.7rem',
                  padding: '0.6rem 0.75rem',
                  borderRadius: '12px',
                  background: 'rgba(30, 27, 75, 0.65)',
                  border: '1px solid rgba(168, 85, 247, 0.4)',
                }}
              >
                <div
                  className="font-mono"
                  style={{
                    width: 34,
                    height: 34,
                    borderRadius: '10px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    background: 'linear-gradient(135deg, #fde047, #f59e0b)',
                    color: '#140b2e',
                    fontWeight: 800,
                    fontSize: '1.05rem',
                    flexShrink: 0,
                  }}
                >
                  {clue.codeDigit}
                </div>
                <div>
                  <div style={{ fontSize: '0.82rem', fontWeight: 700, color: '#e2e8f0' }}>
                    L{clue.level}: {clue.label}
                  </div>
                  <div style={{ fontSize: '0.74rem', color: '#cbd5e1' }}>{clue.detail}</div>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </aside>
  );
}
