'use client'
import { useState, useLayoutEffect } from 'react'
import Link from 'next/link'
import { STAGE_POOLS, SPRINT_ENDINGS } from '../data/pm-game-cards'

const STATS_CONFIG = [
  { key: 'scope', label: 'Scope', color: 'bg-violet-500' },
  { key: 'morale',  label: 'Morale',  color: 'bg-emerald-500' },
  { key: 'trust',   label: 'Trust',   color: 'bg-sky-500' },
  { key: 'tech',    label: 'Tech',    color: 'bg-amber-500' },
  { key: 'quality', label: 'Quality', color: 'bg-yellow-400' },
]

const INITIAL_STATS = { scope: 5, morale: 5, trust: 5, tech: 5, quality: 5 }
const STAGES = ['Discovery', 'Strategy', 'Design', 'Development', 'Testing']

// ── Legendary cards — fire after stages 1 and 3 ──────────────────────────────

const LEGENDARY_CARDS = [
  {
    id: 'PM-inf', insertAfterStage: 1,
    title: 'The CEO Discovers AI',
    body: 'i listened to this podcast this weekend about AI. It sounds like the future. We should add AI to this.',
    choices: [
      { label: "Add an AI feature immediately.",         desc: "'Great idea -- we've actually been thinking about this.'",      effects: { scope: -1 },   consequence: "It's on the roadmap. Nobody knows what the AI feature actually does yet. Including the CEO." },
      { label: "Ask what problem it solves.",            desc: "Try to connect the idea to an actual user need.",               effects: { quality: 1 },             consequence: "Smart question. Wrong room. The CEO is now describing a problem that doesn't exist." },
      { label: 'Create an "AI strategy task force".',    desc: "Form a group dedicated to thinking about AI.",                  effects: { morale: -1 },              consequence: "A task force. The team knows what task forces produce. Spoiler: it's another meeting." },
      { label: 'Add "AI" to the roadmap slide.',         desc: "Update the deck. Problem solved.",                              effects: { trust: 1 },  consequence: "The slide now says AI. Nothing else has changed. The CEO is satisfied." },
    ],
  },
  {
    id: 'PM-inf2', insertAfterStage: 3,
    title: 'The All-Hands Reorg',
    body: 'hey quick heads up - restructuring announcement going out tomorrow. your team is moving under Infrastructure now. no changes to your roadmap tho :)',
    choices: [
      { label: "Absorb it and move forward.",           desc: "React with a thumbs up and pretend this won't affect anything.",  effects: { trust: 1 },             consequence: "You stayed calm. The new infra lead already has opinions about your backlog. Several of them." },
      { label: "Schedule a team offsite immediately.",  desc: "'Let's realign on priorities.'",                                  effects: { morale: 1 },             consequence: "Team loves it. Roadmap loses a week. They think it was worth it. You're not sure." },
      { label: "Ask for clarity before committing.",    desc: "Find out what 'no changes' actually means.",                      effects: { scope: 1 },              consequence: "Reasonable. Respected. You know 'no changes to your roadmap' is aspirational, not operational." },
    ],
  },
]

// ── Build a shuffled card sequence each game ─────────────────────────────────

function shuffle(arr) {
  const a = [...arr]
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]]
  }
  return a
}

function buildSequence() {
  const seq = []
  for (let s = 0; s <= 4; s++) {
    const drawn = shuffle(STAGE_POOLS[s]).slice(0, 3).map(c => ({ ...c, type: 'stage', stage: s }))
    seq.push(...drawn)
    const leg = LEGENDARY_CARDS.find(l => l.insertAfterStage === s)
    if (leg) seq.push({ ...leg, type: 'legendary', stage: s })
  }
  return seq
}

// ── Outcome helpers ──────────────────────────────────────────────────────────

const OUTCOME_TIERS = [
  {
    name: 'Complete Disaster',
    emoji: '💥',
    flavor: "Something went catastrophically wrong. The product technically launched, but the project collapsed under the weight of scope, chaos, or exhaustion. You shipped... something.",
  },
  {
    name: 'Multiple System Failures',
    emoji: '🚨',
    flavor: "The product launched, but several systems were already cracking. Deadlines slipped. Technical issues piled up. Confidence dropped. Everyone is calling this \"phase one.\"",
  },
  {
    name: 'Rough Ride',
    emoji: '🌧',
    flavor: "You made it to launch, but the road was bumpy. Tradeoffs were made. Corners were cut. Everyone felt the pressure. The product works, but nobody is celebrating yet.",
  },
  {
    name: 'Battle-Worn PM',
    emoji: '🪖',
    flavor: "This was a hard project. You negotiated scope, managed expectations, and made difficult calls. The team trusts you. The product shipped. That counts.",
  },
  {
    name: 'The Clean Launch',
    emoji: '🚀',
    flavor: "Everything came together. The roadmap held. The team stayed motivated. The product delivered real value. People are already asking what comes next.",
  },
]

const PM_STYLES = {
  balanced:  { emoji: '⚖️', title: 'The Balanced PM', desc: "You navigated the chaos without leaning too far in any direction. Not flashy, but effective." },
  scope:     { emoji: '✂️', title: 'The Minimalist', desc: "You cut scope ruthlessly. The product is simple, focused, and missing several things people expected." },
  morale:    { emoji: '🧩', title: 'The Glue', desc: "Your team stuck together through the chaos. You may not have delivered every feature, but no one cried in a sprint review." },
  trust:     { emoji: '🤝', title: 'The Diplomat', desc: "You kept leadership happy through every twist and turn. Some say you're a skilled communicator. Others say you're excellent at saying \"great idea\" in twelve different ways." },
  tech:      { emoji: '🔧', title: 'The Builder', desc: "Your engineers trust you. The system is stable, the architecture is clean, and the codebase does not whisper threats in the night." },
  quality:   { emoji: '🎯', title: 'The Product Whisperer', desc: "You kept the product focused on solving real problems. Users understand it. A rare achievement." },
  executive: { emoji: '🗣️', title: 'The Executive Whisperer', desc: "Leadership loved you. Users are still figuring out the product." },
  rebel:     { emoji: '🏴‍☠️', title: 'The Rebel PM', desc: "You built the right product. You also annoyed several executives along the way." },
  taskmaster:{ emoji: '⏱️', title: 'The Taskmaster', desc: "The product shipped. Your team now sleeps for a week." },
  shipper:   { emoji: '🚢', title: 'The Shipper', desc: "Your roadmap was ambitious. Very ambitious. Perhaps too ambitious." },
}

// Balanced first, then the telling combinations, then whichever stat is strongest.
function getPmStyle(stats) {
  const values = Object.values(stats)
  const max = Math.max(...values)
  const min = Math.min(...values)
  if (max - min <= 2) return PM_STYLES.balanced
  if (stats.trust === max && stats.quality <= 4) return PM_STYLES.executive
  if (stats.quality === max && stats.trust <= 4) return PM_STYLES.rebel
  if (stats.morale === min && min <= 3) return PM_STYLES.taskmaster
  if (stats.scope === min && min <= 3) return PM_STYLES.shipper
  return PM_STYLES[Object.keys(stats).find(k => stats[k] === max)]
}

function getOutcome(stats) {
  const worst = Math.min(...Object.values(stats))
  const tier = worst >= 7 ? 4 : worst >= 5 ? 3 : worst >= 3 ? 2 : worst >= 1 ? 1 : 0
  const outcome = OUTCOME_TIERS[tier]
  return { name: outcome.name, emoji: outcome.emoji, flavorText: outcome.flavor, tier, pmStyle: getPmStyle(stats) }
}

function clamp(v) { return Math.max(0, v) }
function applyEffects(stats, effects) {
  const next = { ...stats }
  for (const [k, v] of Object.entries(effects)) next[k] = clamp(next[k] + Math.max(-1, Math.min(1, v)))
  return next
}

// ── Design tokens ────────────────────────────────────────────────────────────

const STAT_COLORS = { scope: '#6554c0', tech: '#ff991f', morale: '#36b37e', quality: '#ec5a8f', trust: '#4bade8' }
const STAT_DESCS  = { scope: 'Roadmap focus', tech: 'Codebase health', morale: 'Team energy', quality: 'Product quality', trust: 'Stakeholder confidence' }
const EPIC_STYLES = {
  DISCOVERY:   { bg: '#eae6ff', color: '#6554c0' },
  STRATEGY:    { bg: '#deebff', color: '#0052cc' },
  DESIGN:      { bg: '#fce4ec', color: '#c2185b' },
  DEVELOPMENT: { bg: '#deebff', color: '#0052cc' },
  TESTING:     { bg: '#e3fcef', color: '#00875a' },
  URGENT:      { bg: '#ffebe6', color: '#de350b' },
}
const TIER_COLORS = ['#de350b', '#ff991f', '#ffab00', '#0052cc', '#00875a']

// ── GameNav ───────────────────────────────────────────────────────────────────

function GameNav({ crumb, dayLabel, onRestart, onBack }) {
  const nav = { background: '#fff', borderBottom: '1px solid #dfe1e6', display: 'flex', alignItems: 'center', gap: 14, padding: '0 20px', height: 48, position: 'sticky', top: 0, zIndex: 10 }
  return (
    <div className="pm-nav" style={nav}>
      <span className="pm-nav-brand" style={{ fontFamily: '"Anton", sans-serif', fontSize: 17, letterSpacing: '-.01em' }}>
        PM SURVIVAL<span style={{ color: '#ec5a8f' }}>.</span>
      </span>
      <div className={onBack ? 'pm-nav-crumbs pm-nav-has-back' : 'pm-nav-crumbs'} style={{ display: 'flex', alignItems: 'center', gap: 7, color: '#6b778c', fontSize: 13, fontFamily: '"Droid Sans", sans-serif' }}>
        <Link href="/" style={{ color: '#6b778c', textDecoration: 'none' }}>Home</Link>
        {onBack && (
          <>
            <span style={{ opacity: .45 }}>/</span>
            <button
              onClick={onBack}
              style={{ color: '#0052cc', background: 'none', border: 'none', padding: 0, font: 'inherit', fontWeight: 600, cursor: 'pointer' }}
            >← Board</button>
          </>
        )}
        <span style={{ opacity: .45 }}>/</span>
        <span style={{ color: '#172b4d', fontWeight: 600 }}>{crumb}</span>
      </div>
      <div style={{ flex: 1 }} />
      {dayLabel && (
        <span className="pm-nav-day" style={{ fontSize: 12, fontWeight: 600, color: '#fff', background: '#0052cc', padding: '5px 11px', borderRadius: 3, fontFamily: '"Droid Sans", sans-serif' }}>{dayLabel}</span>
      )}
      {onRestart && (
        <button onClick={onRestart} style={{ fontSize: 12, color: '#6b778c', background: 'none', border: '1px solid #dfe1e6', borderRadius: 3, padding: '5px 10px', cursor: 'pointer', fontFamily: '"Droid Sans", sans-serif' }}>Restart</button>
      )}
      <div className="pm-nav-avatar" style={{ width: 28, height: 28, borderRadius: 999, background: '#ec5a8f', color: '#fff', display: 'grid', placeItems: 'center', fontWeight: 700, fontSize: 12, fontFamily: '"Droid Sans", sans-serif' }}>DM</div>
    </div>
  )
}

// ── StatRail ──────────────────────────────────────────────────────────────────

function StatRail({ stats, effects }) {
  return (
    <div className="pm-stat-rail" style={{ position: 'sticky', top: 70, background: '#fff', border: '1px solid #dfe1e6', borderRadius: 6, padding: '18px 18px 8px' }}>
      <div className="pm-stat-head" style={{ fontSize: 12, fontWeight: 700, letterSpacing: '.06em', textTransform: 'uppercase', color: '#6b778c', fontFamily: '"Droid Sans", sans-serif' }}>Sprint Health</div>
      <div className="pm-stat-head" style={{ fontSize: 12, color: '#6b778c', margin: '3px 0 14px', fontFamily: '"Droid Sans", sans-serif' }}>5 stats · start at 5 / 10</div>
      {STATS_CONFIG.map(({ key, label }) => {
        const val = stats[key]
        const delta = effects?.[key]
        const color = STAT_COLORS[key]
        return (
          <div key={key} className="pm-stat" style={{ padding: '13px 0', borderTop: '1px solid #ebecf0', position: 'relative' }}>
            <div className="pm-stat-row" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
              <span style={{ fontSize: 13, fontWeight: 600, color: '#172b4d', fontFamily: '"Droid Sans", sans-serif' }}>{label}</span>
              <span style={{ fontSize: 15, fontWeight: 700, color: '#42526e', fontVariantNumeric: 'tabular-nums', fontFamily: '"Oswald", sans-serif' }}>{val}</span>
            </div>
            <div className="pm-stat-bar" style={{ height: 8, borderRadius: 4, background: '#ebecf0', marginTop: 8, overflow: 'hidden' }}>
              <div style={{ height: '100%', borderRadius: 4, background: color, width: `${Math.min(val * 10, 100)}%`, transition: 'width .7s cubic-bezier(.2,.8,.2,1)' }} />
            </div>
            {delta != null && (
              <span className="pm-stat-delta" style={{ position: 'absolute', right: 0, top: 9, fontSize: 13, fontWeight: 700, color: delta > 0 ? '#00875a' : '#de350b', fontFamily: '"Droid Sans", sans-serif', animation: 'pmStatDelta 2s ease forwards' }}>
                {delta > 0 ? `+${delta}` : delta}
              </span>
            )}
          </div>
        )
      })}
    </div>
  )
}

// ── IssueCard ─────────────────────────────────────────────────────────────────

function IssueCard({ card, onChoice, chosen, onContinue, continueLabel }) {
  const epic = EPIC_STYLES[card.epic] || { bg: '#f4f5f7', color: '#6b778c' }
  return (
    <div style={{ background: '#fff', border: '1px solid #dfe1e6', borderRadius: 6, boxShadow: '0 1px 2px rgba(9,30,66,.1)', overflow: 'hidden' }}>
      {/* Issue header */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '13px 22px', borderBottom: '1px solid #ebecf0' }}>
        <span style={{ width: 18, height: 18, borderRadius: 3, background: '#36b37e', display: 'grid', placeItems: 'center', color: '#fff', fontSize: 11, fontWeight: 700, flexShrink: 0, fontFamily: '"Droid Sans", sans-serif' }}>›</span>
        <span style={{ fontWeight: 600, color: '#6b778c', fontSize: 13, fontFamily: '"Droid Sans", sans-serif' }}>{card.id}</span>
        <span style={{ fontSize: 10, fontWeight: 700, letterSpacing: '.06em', textTransform: 'uppercase', padding: '3px 8px', borderRadius: 3, background: epic.bg, color: epic.color, fontFamily: '"Droid Sans", sans-serif' }}>{card.epic}</span>
        <span style={{ marginLeft: 'auto', display: 'inline-flex', alignItems: 'center', gap: 6, fontSize: 11, fontWeight: 700, letterSpacing: '.04em', textTransform: 'uppercase', color: '#0052cc', background: '#deebff', padding: '5px 10px', borderRadius: 3, fontFamily: '"Droid Sans", sans-serif' }}>● In Progress</span>
      </div>

      {/* Issue body */}
      <div className="pm-issue-body" style={{ padding: '22px 24px 26px' }}>
        <p className="pm-issue-q" style={{ fontFamily: '"Ubuntu", sans-serif', fontWeight: 500, fontSize: 24, lineHeight: 1.38, margin: 0, color: '#172b4d' }}>
          {card.scenario.replace(/\s*What do you do\?$/i, '')}
        </p>

        <div className="pm-issue-ask" style={{ fontSize: 14, fontWeight: 700, letterSpacing: '.06em', textTransform: 'uppercase', color: '#de350b', margin: '34px 0 14px', fontFamily: '"Droid Sans", sans-serif' }}>
          What do you do?
        </div>

        <div>
          {card.choices.map((choice, i) => {
            const isChosen = chosen?.index === i
            const isOther  = chosen && !isChosen
            return (
              <button
                key={i}
                onClick={!chosen ? () => onChoice(choice, i) : undefined}
                disabled={!!chosen}
                className={chosen ? undefined : 'pm-game-opt'}
                style={{
                  display: 'block', width: '100%', textAlign: 'left',
                  background: isChosen ? '#e3fcef' : '#fff',
                  border: `1.5px solid ${isChosen ? '#00875a' : '#dfe1e6'}`,
                  borderRadius: 8,
                  padding: isOther ? '11px 18px' : '16px 44px 16px 18px',
                  cursor: chosen ? 'default' : 'pointer',
                  marginBottom: 10, position: 'relative',
                  opacity: isOther ? .38 : 1,
                  boxShadow: isChosen ? '0 0 0 1px #00875a' : 'none',
                  transition: 'padding .2s',
                }}
              >
                <div className="pm-opt-title" style={{ fontFamily: '"Droid Sans", sans-serif', fontWeight: 700, fontSize: 19, lineHeight: 1.3, color: '#172b4d' }}>
                  {choice.label}
                </div>
                {!isOther && (
                  <div className="pm-opt-desc" style={{ fontFamily: '"Droid Sans", sans-serif', fontWeight: 400, fontStyle: 'italic', fontSize: 16.5, color: '#172b4d', lineHeight: 1.5, marginTop: 11 }}>{choice.desc}</div>
                )}
                {!chosen && (
                  <span className="pm-opt-arrow" style={{ position: 'absolute', right: 16, top: '50%', transform: 'translateY(-50%) translateX(-4px)', color: '#0065ff', fontSize: 17, opacity: 0, transition: 'opacity .15s, transform .15s', pointerEvents: 'none' }}>→</span>
                )}
              </button>
            )
          })}
        </div>

        {/* Resolved modal */}
        {chosen && (
          <div style={{ position: 'fixed', inset: 0, zIndex: 200, display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'rgba(9,30,66,.5)', animation: 'gameRev .2s ease' }}>
            <div className="pm-result" style={{ background: '#fff', borderRadius: 8, boxShadow: '0 8px 32px rgba(9,30,66,.3)', padding: '28px 32px 22px', maxWidth: 520, width: '90%', textAlign: 'left', fontFamily: '"Droid Sans", sans-serif' }}>
              <div style={{ fontSize: 12, fontWeight: 700, letterSpacing: '.06em', textTransform: 'uppercase', color: '#00875a' }}>✓ Resolved</div>
              <p className="pm-result-text" style={{ fontSize: 23, lineHeight: 1.45, color: '#172b4d', margin: '12px 0 26px' }}>{chosen.consequence}</p>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 12, borderTop: '1px solid #ebecf0', paddingTop: 16 }}>
                <div style={{ display: 'flex', gap: 14 }}>
                  {Object.entries(chosen.effects).map(([k, v]) => (
                    <span key={k} style={{ fontSize: 14, fontWeight: 700, color: v > 0 ? '#00875a' : '#de350b' }}>
                      {STATS_CONFIG.find(c => c.key === k)?.label} {v > 0 ? `+${v}` : v}
                    </span>
                  ))}
                </div>
                <button
                  onClick={onContinue}
                  style={{ background: '#fff', color: '#42526e', border: '1px solid #c1c7d0', borderRadius: 4, fontSize: 14, fontWeight: 600, padding: '9px 16px', cursor: 'pointer', fontFamily: 'inherit' }}
                  onMouseEnter={e => { e.currentTarget.style.background = '#f4f5f7' }}
                  onMouseLeave={e => { e.currentTarget.style.background = '#fff' }}
                >{continueLabel ?? '← Back to jira'}</button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

// ── ConsequencePanel (for legendary/Slack cards after choice) ─────────────────

function ConsequencePanel({ chosen, onContinue }) {
  return (
    <div style={{ background: '#fff', border: '1px solid #dfe1e6', borderRadius: 6, boxShadow: '0 1px 2px rgba(9,30,66,.1)', padding: '28px 28px 24px', animation: 'gameRev .35s cubic-bezier(.2,.8,.2,1)' }}>
      <div style={{ fontSize: 12, fontWeight: 700, letterSpacing: '.06em', textTransform: 'uppercase', color: '#6b778c', marginBottom: 14, fontFamily: '"Droid Sans", sans-serif' }}>Sent · Jordan Chen (CEO)</div>
      <p style={{ fontSize: 16, lineHeight: 1.55, color: '#172b4d', margin: 0, fontFamily: '"Droid Sans", sans-serif' }}>{chosen.consequence}</p>
      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginTop: 18 }}>
        {Object.entries(chosen.effects).map(([k, v]) => {
          const cfg = STATS_CONFIG.find(s => s.key === k)
          return (
            <span key={k} style={{ fontSize: 12, fontWeight: 700, padding: '4px 10px', borderRadius: 3, background: v > 0 ? '#e3fcef' : '#ffebe6', color: v > 0 ? '#00875a' : '#de350b', fontFamily: '"Droid Sans", sans-serif' }}>
              {cfg.label} {v > 0 ? `+${v}` : v}
            </span>
          )
        })}
      </div>
      <div style={{ marginTop: 20, display: 'flex', justifyContent: 'flex-end' }}>
        <button
          onClick={onContinue}
          style={{ background: '#0052cc', color: '#fff', border: 'none', borderRadius: 4, fontFamily: '"Droid Sans", sans-serif', fontSize: 14, fontWeight: 600, padding: '9px 18px', cursor: 'pointer' }}
          onMouseEnter={e => { e.currentTarget.style.background = '#0065ff' }}
          onMouseLeave={e => { e.currentTarget.style.background = '#0052cc' }}
        >Next issue →</button>
      </div>
    </div>
  )
}

// ── SlackModal ────────────────────────────────────────────────────────────────

function SlackModal({ card, onChoice, chosen, onContinue }) {
  return (
    <div style={{ position: 'fixed', inset: 0, zIndex: 50 }}>
      {/* Scrim */}
      <div style={{ position: 'absolute', inset: 0, background: 'rgba(9,30,66,.72)' }} />

      {/* Alert pill */}
      <div style={{
        position: 'absolute', top: 64, left: '50%',
        transform: 'translateX(-50%)',
        background: '#de350b', color: '#fff', borderRadius: 999,
        padding: '8px 18px', fontSize: 13, fontWeight: 700,
        display: 'flex', alignItems: 'center', gap: 8, whiteSpace: 'nowrap',
        boxShadow: '0 4px 14px rgba(222,53,11,.5)', zIndex: 52,
        fontFamily: '"Droid Sans", sans-serif',
        animation: 'pmAlertDrop .4s cubic-bezier(.2,.8,.2,1)',
      }}>
        <span style={{ width: 8, height: 8, borderRadius: '50%', background: '#fff', display: 'inline-block', animation: 'pmPulse 1.2s ease-in-out infinite' }} />
        New direct message · Jordan Chen (CEO)
      </div>

      {/* Slack window */}
      <div className="pm-slack-scroll" style={{ position: 'absolute', inset: 0, display: 'flex', overflowY: 'auto', padding: '100px 24px 24px' }}>
        <div style={{ margin: 'auto', width: '100%', maxWidth: 680, borderRadius: 10, overflow: 'hidden', boxShadow: '0 24px 60px rgba(0,0,0,.5)' }}>
          {/* Mac traffic lights */}
          <div style={{ background: '#1a1d21', display: 'flex', alignItems: 'center', gap: 6, padding: '10px 14px 8px' }}>
            {['#ff5f57', '#ffbd2e', '#28ca41'].map(c => <div key={c} style={{ width: 12, height: 12, borderRadius: '50%', background: c }} />)}
          </div>

          <div className="pm-slack-body" style={{ display: 'flex', minHeight: 460 }}>
            {/* Sidebar */}
            <div className="pm-slack-side" style={{ width: 200, background: '#3f0e40', display: 'flex', flexDirection: 'column', padding: '8px 0', flexShrink: 0 }}>
              <div style={{ padding: '4px 12px 8px', fontFamily: '"Lato", sans-serif', fontWeight: 700, fontSize: 15, color: '#fff' }}>Acme Product Co</div>
              {['Home', 'DMs', 'Activity'].map(item => (
                <div key={item} style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '4px 20px', color: 'rgba(255,255,255,.5)', fontSize: 13, fontFamily: '"Lato", sans-serif' }}>
                  <div style={{ width: 14, height: 14, borderRadius: 3, background: 'rgba(255,255,255,.2)', flexShrink: 0 }} />{item}
                </div>
              ))}
              <div style={{ padding: '10px 12px 4px', fontSize: 11, fontWeight: 900, letterSpacing: '.12em', textTransform: 'uppercase', color: 'rgba(255,255,255,.4)', fontFamily: '"Lato", sans-serif' }}>Channels</div>
              {['#general', '#eng-team', '#design-sync', '#all-hands'].map(ch => (
                <div key={ch} style={{ margin: '1px 8px', padding: '4px 8px', borderRadius: 4, background: 'transparent', color: 'rgba(255,255,255,.5)', fontSize: 13, fontFamily: '"Lato", sans-serif', display: 'flex', alignItems: 'center', gap: 4 }}>
                  {ch}
                </div>
              ))}
              <div style={{ padding: '10px 12px 4px', fontSize: 11, fontWeight: 900, letterSpacing: '.12em', textTransform: 'uppercase', color: 'rgba(255,255,255,.4)', fontFamily: '"Lato", sans-serif' }}>Direct Messages</div>
              {[{ name: 'Jordan Chen (CEO)', online: true }, { name: 'You', online: false }].map(u => (
                <div key={u.name} style={{ margin: '1px 8px', padding: '4px 8px', borderRadius: 4, background: u.name === 'Jordan Chen (CEO)' ? '#1264a3' : 'transparent', color: u.name === 'Jordan Chen (CEO)' ? '#fff' : 'rgba(255,255,255,.4)', fontSize: 12, fontFamily: '"Lato", sans-serif', display: 'flex', alignItems: 'center', gap: 6 }}>
                  <div style={{ width: 8, height: 8, borderRadius: '50%', background: u.online ? '#2bac76' : '#6b778c', flexShrink: 0 }} />{u.name}
                  {u.name === 'Jordan Chen (CEO)' && <span style={{ marginLeft: 'auto', background: '#de350b', color: '#fff', fontSize: 10, fontWeight: 700, borderRadius: 10, padding: '1px 5px', fontFamily: '"Lato", sans-serif' }}>1</span>}
                </div>
              ))}
            </div>

            {/* Channel pane */}
            <div style={{ flex: 1, background: '#fff', display: 'flex', flexDirection: 'column', minWidth: 0 }}>
              <div style={{ display: 'flex', alignItems: 'center', padding: '10px 18px', borderBottom: '1px solid #e8e8e8', gap: 8 }}>
                <div style={{ width: 20, height: 20, borderRadius: '50%', background: '#f59e0b', display: 'grid', placeItems: 'center', color: '#fff', fontSize: 10, fontWeight: 700, fontFamily: '"Lato", sans-serif', flexShrink: 0 }}>JC</div>
                <span style={{ fontSize: 14, fontWeight: 700, color: '#1d1c1d', fontFamily: '"Lato", sans-serif' }}>Jordan Chen</span>
                <span style={{ fontSize: 11, background: '#dcf0e4', color: '#007a5a', padding: '1px 5px', borderRadius: 3, fontFamily: '"Lato", sans-serif' }}>active</span>
              </div>

              <div style={{ flex: 1, padding: '16px 18px', overflowY: 'auto' }}>
                {/* CEO message */}
                <div style={{ display: 'flex', gap: 10, marginBottom: 12 }}>
                  <div style={{ width: 36, height: 36, borderRadius: 4, background: '#f59e0b', flexShrink: 0, display: 'grid', placeItems: 'center', color: '#fff', fontSize: 13, fontWeight: 700, fontFamily: '"Lato", sans-serif' }}>JC</div>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ display: 'flex', alignItems: 'baseline', gap: 8, marginBottom: 2 }}>
                      <span style={{ fontSize: 14, fontWeight: 700, color: '#1d1c1d', fontFamily: '"Lato", sans-serif' }}>Jordan Chen</span>
                      <span style={{ fontSize: 12, color: '#616061', fontFamily: '"Lato", sans-serif' }}>just now</span>
                      <span style={{ fontSize: 11, background: '#dcf0e4', color: '#007a5a', padding: '1px 5px', borderRadius: 3, fontFamily: '"Lato", sans-serif' }}>active</span>
                    </div>
                    <p style={{ fontSize: 14, color: '#1d1c1d', margin: 0, lineHeight: 1.46, fontFamily: '"Lato", sans-serif' }}>{card.body}</p>
                    <div style={{ display: 'flex', gap: 4, marginTop: 6 }}>
                      {['😰', '🤔', '🙃'].map(e => <span key={e} style={{ fontSize: 16, padding: '2px 4px', borderRadius: 4, cursor: 'pointer' }}>{e}</span>)}
                    </div>
                  </div>
                </div>

                {!chosen ? (
                  <>
                    {/* Reply separator */}
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8, margin: '14px 0 10px' }}>
                      <div style={{ flex: 1, height: 1, background: '#e8e8e8' }} />
                      <span style={{ fontSize: 12, color: '#616061', fontFamily: '"Lato", sans-serif' }}>Reply as yourself</span>
                      <div style={{ flex: 1, height: 1, background: '#e8e8e8' }} />
                    </div>
                    <div style={{ fontSize: 12, color: '#616061', marginBottom: 8, fontFamily: '"Lato", sans-serif' }}>How do you respond?</div>
                    {card.choices.map((choice, i) => (
                      <div
                        key={i}
                        className="pm-slack-reply"
                        onClick={() => onChoice(choice, i)}
                        style={{ padding: '10px 12px', borderRadius: 4, cursor: 'pointer', marginBottom: 4, borderLeft: '3px solid transparent', fontFamily: '"Lato", sans-serif' }}
                      >
                        <div style={{ fontWeight: 700, fontSize: 15, color: '#1d1c1d', fontFamily: '"Droid Sans", sans-serif' }}>{choice.label}</div>
                        <div style={{ fontSize: 13, color: '#4a4a4a', marginTop: 6, lineHeight: 1.4, fontFamily: '"Droid Sans", sans-serif' }}>{choice.desc}</div>
                      </div>
                    ))}
                  </>
                ) : (
                  <div style={{ marginTop: 18, animation: 'gameRev .35s cubic-bezier(.2,.8,.2,1)', fontFamily: '"Lato", sans-serif' }}>
                    <div style={{ borderLeft: '3px solid #00875a', paddingLeft: 14 }}>
                      <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: '.06em', textTransform: 'uppercase', color: '#00875a' }}>Result</div>
                      <p style={{ fontSize: 18, lineHeight: 1.45, color: '#172b4d', margin: '6px 0 0' }}>{chosen.consequence}</p>
                    </div>
                    <div style={{ marginTop: 36, display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12, borderTop: '1px solid #e8e8e8', paddingTop: 14 }}>
                      <div style={{ display: 'flex', gap: 14 }}>
                        {Object.entries(chosen.effects).map(([k, v]) => (
                          <span key={k} style={{ fontSize: 14, fontWeight: 700, color: v > 0 ? '#00875a' : '#de350b' }}>
                            {STATS_CONFIG.find(c => c.key === k)?.label} {v > 0 ? `+${v}` : v}
                          </span>
                        ))}
                      </div>
                      <button
                        onClick={onContinue}
                        style={{ background: '#fff', color: '#42526e', border: '1px solid #c1c7d0', borderRadius: 4, fontFamily: 'inherit', fontSize: 14, fontWeight: 700, padding: '9px 16px', cursor: 'pointer' }}
                        onMouseEnter={e => { e.currentTarget.style.background = '#f4f5f7' }}
                        onMouseLeave={e => { e.currentTarget.style.background = '#fff' }}
                      >Continue →</button>
                    </div>
                  </div>
                )}
              </div>

              {/* Composer */}
              <div className="pm-slack-composer" style={{ borderTop: '1px solid #e8e8e8', padding: '8px 12px' }}>
                <div style={{ border: '1px solid #ddd', borderRadius: 8, overflow: 'hidden' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 6, padding: '5px 10px', borderBottom: '1px solid #e8e8e8', background: '#f8f8f8' }}>
                    {['B', 'I', 'S'].map(f => <button key={f} style={{ fontSize: 12, color: '#616061', fontWeight: 700, width: 20, height: 20, background: 'none', border: 'none', cursor: 'pointer', fontFamily: '"Lato", sans-serif' }}>{f}</button>)}
                  </div>
                  <div style={{ padding: '8px 12px', fontSize: 14, color: '#ccc', fontFamily: '"Lato", sans-serif' }}>Message Jordan Chen</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

// ── BoardTicket ───────────────────────────────────────────────────────────────

function BoardTicket({ card, epic, clickable, locked, done, onCardClick }) {
  const [hovered, setHovered] = useState(false)
  return (
    <div
      onClick={clickable ? () => onCardClick(card.seqIdx) : undefined}
      onMouseEnter={clickable ? () => setHovered(true)  : undefined}
      onMouseLeave={clickable ? () => setHovered(false) : undefined}
      style={{
        background: '#fff',
        border: `1.5px solid ${hovered ? '#0065ff' : clickable && !done ? '#4c9aff' : '#dfe1e6'}`,
        borderRadius: 4,
        padding: '12px 14px',
        marginBottom: 8,
        cursor: clickable ? 'pointer' : 'default',
        opacity: locked ? 0.5 : done ? 0.6 : 1,
        boxShadow: hovered ? '0 2px 8px rgba(0,101,255,.18)' : clickable && !done ? '0 1px 3px rgba(0,82,204,.12)' : '0 1px 2px rgba(9,30,66,.08)',
        transition: 'border-color .15s, box-shadow .15s',
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
        <span style={{ fontSize: 9, fontWeight: 700, letterSpacing: '.06em', textTransform: 'uppercase', padding: '2px 7px', borderRadius: 3, background: epic.bg, color: epic.color, fontFamily: '"Droid Sans", sans-serif' }}>
          {card.epic}
        </span>
        {done && <span style={{ marginLeft: 'auto', fontSize: 11, color: '#00875a', fontWeight: 700, fontFamily: '"Droid Sans", sans-serif' }}>✓ Done</span>}
      </div>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: 10 }}>
        <span style={{ fontFamily: 'monospace', fontSize: 11, color: '#6b778c' }}>{card.id}</span>
        {clickable && (
          <span style={{ fontSize: 11, color: hovered ? '#0052cc' : '#6b778c', fontWeight: 600, fontFamily: '"Droid Sans", sans-serif', transition: 'color .15s' }}>
            {done ? 'Review →' : 'Open →'}
          </span>
        )}
      </div>
    </div>
  )
}

// ── JiraBoard ─────────────────────────────────────────────────────────────────

function JiraBoard({ stageIdx, stageCards, doneSet, onCardClick }) {
  const todos = stageCards.filter(c => !doneSet.has(c.seqIdx))
  const done  = stageCards.filter(c =>  doneSet.has(c.seqIdx))

  const COLUMNS = [
    { id: 'todo',   label: 'To Do',       dotColor: '#dfe1e6', cards: todos },
    { id: 'inprog', label: 'In Progress',  dotColor: '#0052cc', cards: [] },
    { id: 'done',   label: 'Done',         dotColor: '#00875a', cards: done },
  ]

  return (
    <div>
      <div style={{ marginBottom: 22 }}>
        <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: '.1em', textTransform: 'uppercase', color: '#6b778c', fontFamily: '"Droid Sans", sans-serif' }}>
          Sprint {stageIdx + 1} of 5
        </div>
        <h1 style={{ fontFamily: '"Oswald", sans-serif', fontWeight: 600, fontSize: 26, letterSpacing: '.02em', textTransform: 'uppercase', color: '#172b4d', margin: '4px 0 6px' }}>
          {STAGES[stageIdx]}
        </h1>
        <div style={{ fontSize: 13, color: '#6b778c', fontFamily: '"Droid Sans", sans-serif' }}>
          {done.length} of {stageCards.length} tickets resolved · click a ticket to open it
        </div>
      </div>

      <div className="pm-board-grid">
        {COLUMNS.map(col => (
          <div key={col.id} className={col.cards.length === 0 ? 'pm-col-empty' : undefined}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 7, marginBottom: 9, padding: '0 2px' }}>
              <div style={{ width: 8, height: 8, borderRadius: 2, background: col.dotColor }} />
              <span style={{ fontSize: 11, fontWeight: 700, letterSpacing: '.08em', textTransform: 'uppercase', color: '#6b778c', fontFamily: '"Droid Sans", sans-serif' }}>
                {col.label}
              </span>
              <span style={{ fontSize: 11, color: '#6b778c', background: '#ebecf0', borderRadius: 10, padding: '1px 7px', fontFamily: '"Droid Sans", sans-serif' }}>
                {col.cards.length}
              </span>
            </div>
            <div style={{ background: '#ebecf0', borderRadius: 6, padding: 8, minHeight: 100 }}>
              {col.cards.map((card, i) => {
                const epic = EPIC_STYLES[card.epic] || { bg: '#f4f5f7', color: '#6b778c' }
                const isTodo = col.id === 'todo'
                const isDone = col.id === 'done'
                return (
                  <BoardTicket
                    key={card.id}
                    card={card}
                    epic={epic}
                    clickable={isTodo ? i === 0 : isDone}
                    locked={isTodo && i > 0}
                    done={isDone}
                    onCardClick={onCardClick}
                  />
                )
              })}
              {col.cards.length === 0 && (
                <div style={{ display: 'grid', placeItems: 'center', minHeight: 70, color: '#c1c7d0', fontSize: 12, fontFamily: '"Droid Sans", sans-serif' }}>
                  No tickets
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

// ── IntroScreen ───────────────────────────────────────────────────────────────

function Goal({ color, end = '', children }) {
  return (
    <span style={{ whiteSpace: 'nowrap' }}>
      <span style={{ color }}>{children}</span>{end}
    </span>
  )
}

function IntroScreen({ onStart }) {
  const body = { fontSize: 17, lineHeight: 1.42, color: '#172b4d', margin: '12px 0 0' }
  return (
    <div style={{ background: '#f4f5f7', minHeight: '100vh', fontFamily: '"Ubuntu", sans-serif' }}>
      <GameNav crumb="New game" />
      <div style={{ maxWidth: 760, margin: '0 auto', padding: '44px 24px 70px' }}>

        {/* Hero row */}
        <div className="pm-intro-hero" style={{ display: 'flex', gap: 30, alignItems: 'flex-start' }}>
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ fontWeight: 700, fontSize: 12, letterSpacing: '.08em', textTransform: 'uppercase', color: '#d13b78' }}>A product management game where every answer is also a trap.</div>
            <h1 style={{ fontFamily: '"Oswald", sans-serif', fontWeight: 700, fontSize: 'clamp(34px,6vw,56px)', lineHeight: 1.04, letterSpacing: '.005em', textTransform: 'uppercase', margin: '12px 0 0', color: '#172b4d' }}>What Kind of Product Manager Are You?</h1>
          </div>
        {/* Tilted ticket badge */}
          <div className="pm-intro-badge" style={{ flexShrink: 0, width: 168, background: '#fff', border: '1px solid #dfe1e6', borderRadius: 10, boxShadow: '0 6px 18px rgba(9,30,66,.12)', padding: '15px 16px', transform: 'rotate(3deg)' }}>
            <div style={{ fontSize: 11, color: '#6b778c', fontFamily: 'monospace' }}>DISC—001</div>
            <span style={{ display: 'inline-block', fontSize: 9, fontWeight: 700, letterSpacing: '.06em', textTransform: 'uppercase', color: '#fff', background: '#6554c0', padding: '2px 7px', borderRadius: 3, marginTop: 8 }}>Discovery</span>
            <div style={{ fontFamily: '"Oswald", sans-serif', fontWeight: 500, fontSize: 14, lineHeight: 1.32, marginTop: 9, color: '#172b4d' }}>The CEO has three product visions. You have room for one.</div>
            <div style={{ fontFamily: '"Ubuntu", sans-serif', fontWeight: 700, fontSize: 11, color: '#ec5a8f', marginTop: 10 }}>What do you do?</div>
          </div>
        </div>

        {/* Instructions */}
        <div style={{ fontFamily: '"Impact", "Anton", sans-serif', fontSize: 22, lineHeight: 1.35, fontWeight: 400, letterSpacing: '.02em', color: '#172b4d', margin: '34px 0 20px' }}>
          THE GOAL:
          <ul style={{ fontFamily: '"Ubuntu", sans-serif', fontSize: 17, fontWeight: 700, letterSpacing: '.03em', textTransform: 'uppercase', listStyle: 'none', margin: '8px 0 0', padding: '0 0 0 28px', display: 'grid', gap: 5 }}>
            <li>Ship <Goal color="#6554c0" end=".">on time</Goal></li>
            <li>Keep the team <Goal color="#00875a" end=".">motivated</Goal></li>
            <li>Keep stakeholders&rsquo; <Goal color="#0b75b0" end=".">trust</Goal></li>
            <li>Launch something <Goal color="#b26200" end=".">well built</Goal></li>
            <li>Make it something people <Goal color="#d13b78" end=".">actually want</Goal></li>
          </ul>
        </div>
        <p style={body}>You have 5 sprints to get from discovery to launch. Your choices decide how it goes and what kind of PM you are.</p>
        <p style={body}>Remember, every choice is a tradeoff. And watch out for urgent Slack messages.</p>

        {/* Start */}
        <button
          onClick={onStart}
          className="pm-start-btn"
          style={{ marginTop: 34, fontFamily: '"Oswald", sans-serif', fontWeight: 600, fontSize: 19, letterSpacing: '.03em', textTransform: 'uppercase', background: '#ec5a8f', color: '#fff', border: 'none', borderRadius: 8, padding: '15px 40px', cursor: 'pointer', boxShadow: '0 4px 0 #c8407a' }}
        >Start Sprint 1: Discovery</button>
      </div>
    </div>
  )
}

// ── SprintDoneScreen ──────────────────────────────────────────────────────────

function SprintDoneScreen({ stage, onContinue, onRestart }) {
  const { title, line, button } = SPRINT_ENDINGS[stage]
  return (
    <div style={{ background: '#f4f5f7', minHeight: '100vh', fontFamily: '"Ubuntu", sans-serif' }}>
      <GameNav crumb={title} dayLabel={`Sprint ${stage + 1} of 5`} onRestart={onRestart} />
      <div style={{ maxWidth: 760, margin: '0 auto', padding: '44px 24px 70px' }}>
        <ol className="pm-steps" style={{ display: 'flex', gap: 8, listStyle: 'none', margin: 0, padding: 0 }}>
          {STAGES.map((name, i) => {
            const done = i <= stage
            const next = i === stage + 1
            return (
              <li key={name} style={{ flex: 1, minWidth: 0, borderTop: `4px solid ${done ? '#00875a' : next ? '#ec5a8f' : '#dfe1e6'}`, paddingTop: 8, fontSize: 13, fontWeight: next ? 700 : 400, color: done ? '#00875a' : next ? '#172b4d' : '#6b778c' }}>
                <span className={next ? undefined : 'pm-step-name'}>{name}</span>{done && ' ✓'}
              </li>
            )
          })}
        </ol>
        <h1 style={{ fontFamily: '"Oswald", sans-serif', fontWeight: 700, fontSize: 'clamp(34px,6vw,56px)', lineHeight: 1.04, textTransform: 'uppercase', margin: '48px 0 0', color: '#172b4d' }}>{title}</h1>
        <p style={{ fontSize: 21, lineHeight: 1.4, color: '#172b4d', margin: '16px 0 0' }}>{line}</p>
        <button
          onClick={onContinue}
          className="pm-start-btn"
          style={{ marginTop: 34, fontFamily: '"Oswald", sans-serif', fontWeight: 600, fontSize: 19, letterSpacing: '.03em', textTransform: 'uppercase', background: '#ec5a8f', color: '#fff', border: 'none', borderRadius: 8, padding: '15px 32px', cursor: 'pointer', boxShadow: '0 4px 0 #c8407a' }}
        >{button}</button>
      </div>
    </div>
  )
}

// ── ShareButton ───────────────────────────────────────────────────────────────

const GAME_URL = 'https://www.denamurr.com/tools/pm-personality-game'

async function copyText(text) {
  try {
    await navigator.clipboard.writeText(text)
    return true
  } catch {
    const box = document.createElement('textarea')
    box.value = text
    box.style.position = 'fixed'
    box.style.opacity = '0'
    document.body.appendChild(box)
    box.select()
    const ok = document.execCommand('copy')
    box.remove()
    return ok
  }
}

// Phones open the share sheet; computers copy the text.
function ShareButton({ style, launch }) {
  const [label, setLabel] = useState('Share my result')

  async function handleShare() {
    const text = `I got ${style}. My launch: ${launch}.\n\nWhat kind of product manager are you?`
    if (navigator.share && window.matchMedia('(pointer: coarse)').matches) {
      try {
        await navigator.share({ text, url: GAME_URL })
        return
      } catch (e) {
        if (e.name === 'AbortError') return
      }
    }
    setLabel(await copyText(`${text}\n${GAME_URL}`) ? 'Copied. Paste it anywhere.' : 'Could not copy')
    setTimeout(() => setLabel('Share my result'), 3000)
  }

  return (
    <button
      onClick={handleShare}
      aria-live="polite"
      style={{ marginTop: 20, background: '#fff', color: '#b02f66', border: 'none', borderRadius: 6, fontFamily: '"Droid Sans", sans-serif', fontWeight: 700, fontSize: 15, padding: '12px 22px', cursor: 'pointer' }}
    >{label}</button>
  )
}

// ── OutcomeScreen ─────────────────────────────────────────────────────────────

function OutcomeScreen({ stats, sequence, onRestart }) {
  const { name, emoji, flavorText, tier, pmStyle } = getOutcome(stats)
  const borderColor = TIER_COLORS[tier]
  const allVals = Object.values(stats)
  const maxVal = Math.max(...allVals)
  const minVal = Math.min(...allVals)

  return (
    <div style={{ background: '#f4f5f7', minHeight: '100vh', fontFamily: '"Droid Sans", sans-serif' }}>
      <GameNav crumb="Sprint Report" />
      <div style={{ maxWidth: 680, margin: '0 auto', padding: '34px 24px 70px' }}>

        {/* PM Style hero */}
        <div style={{
          position: 'relative', borderRadius: 12, overflow: 'hidden', color: '#fff',
          padding: '30px 32px 28px', boxShadow: '0 6px 18px rgba(9,30,66,.16)',
          background: 'radial-gradient(120% 130% at 88% 0%, rgba(255,255,255,.2), transparent 55%), linear-gradient(135deg, #ec5a8f, #c8407a)',
        }}>
          <span style={{ position: 'absolute', top: 24, right: 30, fontSize: 50, lineHeight: 1 }}>{pmStyle.emoji}</span>
          <div style={{ fontFamily: '"Droid Sans", sans-serif', fontWeight: 700, fontSize: 12, letterSpacing: '.14em', textTransform: 'uppercase', opacity: .88 }}>Your PM Style</div>
          <h1 style={{ fontFamily: '"Oswald", sans-serif', fontWeight: 700, fontSize: 'clamp(36px,7.5vw,52px)', lineHeight: 1, letterSpacing: '.01em', textTransform: 'uppercase', margin: '8px 0 0' }}>{pmStyle.title}</h1>
          <p style={{ fontSize: 15, lineHeight: 1.6, marginTop: 14, opacity: .96, maxWidth: '52ch' }}>{pmStyle.desc}</p>
          <ShareButton style={pmStyle.title} launch={name} />
        </div>

        {/* Verdict */}
        <div style={{ display: 'flex', gap: 18, alignItems: 'center', background: '#fff', border: '1px solid #dfe1e6', borderLeft: `5px solid ${borderColor}`, borderRadius: 10, padding: '20px 22px', marginTop: 16, boxShadow: '0 1px 2px rgba(9,30,66,.1)' }}>
          <span style={{ fontSize: 40, lineHeight: 1, flexShrink: 0 }}>{emoji}</span>
          <div>
            <div style={{ fontFamily: '"Droid Sans", sans-serif', fontWeight: 700, fontSize: 11, letterSpacing: '.14em', textTransform: 'uppercase', color: borderColor }}>
              You brought a product to market · {sequence.length} cards
            </div>
            <h2 style={{ fontFamily: '"Oswald", sans-serif', fontWeight: 600, fontSize: 24, letterSpacing: '.01em', textTransform: 'uppercase', margin: '3px 0 0', color: '#172b4d' }}>{name}</h2>
            <p style={{ fontSize: 14, lineHeight: 1.55, color: '#42526e', margin: '7px 0 0' }}>{flavorText}</p>
          </div>
        </div>

        {/* Final stats */}
        <div style={{ marginTop: 16, background: '#fff', border: '1px solid #dfe1e6', borderRadius: 10, padding: '24px 28px 26px' }}>
          <div style={{ fontFamily: '"Oswald", sans-serif', fontWeight: 600, fontSize: 13, letterSpacing: '.1em', textTransform: 'uppercase', color: '#6b778c', margin: '0 0 14px' }}>Final Sprint Health</div>
          <div className="pm-stats-grid" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '14px 24px' }}>
            {STATS_CONFIG.map(({ key, label }) => {
              const val = stats[key]
              const color = STAT_COLORS[key]
              const isTop = val === maxVal
              const isLow = val === minVal && val < maxVal
              return (
                <div key={key}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
                    <span style={{ fontWeight: 700, fontSize: 13, color: '#172b4d', fontFamily: '"Droid Sans", sans-serif' }}>
                      {label}
                      {isTop && <span style={{ fontWeight: 700, fontSize: 9, color: '#fff', background: '#00875a', padding: '2px 6px', borderRadius: 3, marginLeft: 6, verticalAlign: 'middle' }}>TOP</span>}
                      {isLow && <span style={{ fontWeight: 700, fontSize: 9, color: '#fff', background: '#de350b', padding: '2px 6px', borderRadius: 3, marginLeft: 6, verticalAlign: 'middle' }}>{key === 'scope' ? 'BLOATED' : 'LOW'}</span>}
                    </span>
                    <span style={{ fontFamily: '"Oswald", sans-serif', fontWeight: 600, fontSize: 17, color: '#42526e' }}>{val}</span>
                  </div>
                  <div style={{ height: 8, borderRadius: 4, background: '#ebecf0', marginTop: 7, overflow: 'hidden' }}>
                    <div style={{ height: '100%', borderRadius: 4, background: color, width: `${Math.min(val * 10, 100)}%` }} />
                  </div>
                </div>
              )
            })}
          </div>

          <div style={{ display: 'flex', gap: 30, marginTop: 26, paddingTop: 22, borderTop: '1px solid #ebecf0' }}>
            {[
              { n: `${sequence.filter(c => c.type === 'stage').length}`, l: 'Cards resolved' },
              { n: `${sequence.filter(c => c.type === 'legendary').length}`, l: 'Slack interrupts' },
              { n: `${STATS_CONFIG.filter(s => stats[s.key] <= 3).length}`, l: 'Stats in the red' },
            ].map(({ n, l }) => (
              <div key={l}>
                <div style={{ fontFamily: '"Oswald", sans-serif', fontWeight: 600, fontSize: 26, color: '#172b4d' }}>{n}</div>
                <div style={{ fontSize: 12, color: '#6b778c', marginTop: 2, fontFamily: '"Droid Sans", sans-serif' }}>{l}</div>
              </div>
            ))}
          </div>

          <div style={{ display: 'flex', gap: 12, marginTop: 24 }}>
            <button
              onClick={onRestart}
              style={{ fontFamily: '"Droid Sans", sans-serif', fontWeight: 700, fontSize: 14, borderRadius: 6, padding: '12px 22px', cursor: 'pointer', background: '#0052cc', color: '#fff', border: 'none' }}
              onMouseEnter={e => { e.currentTarget.style.background = '#0065ff' }}
              onMouseLeave={e => { e.currentTarget.style.background = '#0052cc' }}
            >Play again</button>
            <Link href="/" style={{ fontFamily: '"Droid Sans", sans-serif', fontWeight: 700, fontSize: 14, borderRadius: 6, padding: '12px 22px', cursor: 'pointer', background: '#fff', color: '#172b4d', border: '1.5px solid #dfe1e6', textDecoration: 'none', display: 'inline-flex', alignItems: 'center' }}>← Back to site</Link>
          </div>
        </div>
      </div>
    </div>
  )
}

// ── Main game component ───────────────────────────────────────────────────────

export default function RoadmapGameClient() {
  const [gameState, setGameState]           = useState('intro')  // 'intro' | 'playing' | 'outcome'
  const [viewMode,  setViewMode]            = useState('board')  // 'board' | 'card'
  const [activeIdx, setActiveIdx]           = useState(null)
  const [doneSet,   setDoneSet]             = useState(new Set())
  const [stats,     setStats]               = useState(INITIAL_STATS)
  const [chosen,    setChosen]              = useState(null)
  const [answers,   setAnswers]             = useState({})  // seqIdx -> { effects, consequence, index }
  const [sequence,  setSequence]            = useState([])
  const [pendingLegendary, setPendingLeg]   = useState(null)
  const [sprintDone, setSprintDone]         = useState(null)  // stage index just finished

  // Every screen change starts at the top (otherwise the old scroll position carries over)
  useLayoutEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [gameState, viewMode, activeIdx, sprintDone])

  // First stage that still has unresolved cards
  // (while a Slack message is up, keep showing the sprint that was just finished)
  const currentStage = (() => {
    if (pendingLegendary) return pendingLegendary.stage
    if (!sequence.length) return 0
    for (let s = 0; s <= 4; s++) {
      if (sequence.some((c, i) => c.type === 'stage' && c.stage === s && !doneSet.has(i))) return s
    }
    return 4
  })()

  const currentStageCards = sequence
    .map((c, i) => ({ ...c, seqIdx: i }))
    .filter(c => c.type === 'stage' && c.stage === currentStage)

  const activeCard = activeIdx !== null ? sequence[activeIdx] : null
  const showSlack  = !!pendingLegendary

  function handleStart() {
    const seq = buildSequence()
    setSequence(seq)
    setDoneSet(new Set())
    setStats(INITIAL_STATS)
    setChosen(null)
    setAnswers({})
    setActiveIdx(null)
    setViewMode('board')
    setPendingLeg(null)
    setSprintDone(null)
    setGameState('playing')
  }

  // Opening a resolved ticket reviews the answer you already gave it;
  // opening an unresolved one starts fresh.
  function handleCardClick(seqIdx) {
    setActiveIdx(seqIdx)
    setChosen(doneSet.has(seqIdx) ? (answers[seqIdx] ?? null) : null)
    setViewMode('card')
  }

  function handleChoice(choice, index) {
    setStats(prev => applyEffects(prev, choice.effects))
    const result = { effects: choice.effects, consequence: choice.consequence, index }
    setChosen(result)
    setAnswers(prev => ({ ...prev, [activeIdx]: result }))
  }

  // Leave a card without resolving it (not yet chosen) or close out
  // a review of an already-resolved card — neither touches doneSet.
  function handleCancelCard() {
    setActiveIdx(null)
    setChosen(null)
    setViewMode('board')
  }

  function handleBackToBoard() {
    const newDone = new Set(doneSet)
    newDone.add(activeIdx)
    const stage = sequence[activeIdx].stage
    const stageIndices = sequence
      .map((c, i) => (c.type === 'stage' && c.stage === stage ? i : -1))
      .filter(i => i !== -1)
    const stageComplete = stageIndices.every(i => newDone.has(i))

    setDoneSet(newDone)
    setActiveIdx(null)
    setChosen(null)
    setViewMode('board')

    if (stageComplete) {
      const leg = sequence.find(c => c.type === 'legendary' && c.stage === stage)
      if (leg) setPendingLeg(leg)
      else setSprintDone(stage)
    }
  }

  function handleLegendaryChoice(choice) {
    setStats(prev => applyEffects(prev, choice.effects))
    setChosen({ effects: choice.effects, consequence: choice.consequence })
  }

  function handleLegendaryContinue() {
    setSprintDone(pendingLegendary.stage)
    setPendingLeg(null)
    setChosen(null)
  }

  function handleNextSprint() {
    if (sprintDone === STAGES.length - 1) setGameState('outcome')
    setSprintDone(null)
  }

  function handleRestart() {
    setGameState('intro')
    setViewMode('board')
    setActiveIdx(null)
    setDoneSet(new Set())
    setStats(INITIAL_STATS)
    setChosen(null)
    setAnswers({})
    setSequence([])
    setPendingLeg(null)
    setSprintDone(null)
  }

  if (gameState === 'outcome') {
    return <OutcomeScreen stats={stats} sequence={sequence} onRestart={handleRestart} />
  }

  if (gameState === 'intro') {
    return <IntroScreen onStart={handleStart} />
  }

  if (sprintDone !== null) {
    return <SprintDoneScreen stage={sprintDone} onContinue={handleNextSprint} onRestart={handleRestart} />
  }

  // ── Card view ──────────────────────────────────────────────────────────────
  if (viewMode === 'card' && activeCard) {
    const isReviewing = doneSet.has(activeIdx)
    return (
      <div style={{ minHeight: '100vh', background: '#f4f5f7', fontFamily: '"Droid Sans", sans-serif' }}>
        <GameNav
          crumb={`Sprint ${activeCard.stage + 1} — ${STAGES[activeCard.stage]}`}
          dayLabel={`Sprint ${activeCard.stage + 1} of 5`}
          onRestart={handleRestart}
          onBack={handleCancelCard}
        />
        <div className="pm-game-wrap" style={{ maxWidth: 980, margin: '0 auto', padding: '34px 24px 60px', display: 'grid', gridTemplateColumns: '1fr 260px', gap: 28, alignItems: 'start' }}>
          <IssueCard
            card={activeCard}
            onChoice={handleChoice}
            chosen={chosen}
            onContinue={isReviewing ? handleCancelCard : handleBackToBoard}
            continueLabel={isReviewing ? '← Back to board' : '← Back to jira'}
          />
          <StatRail stats={stats} effects={isReviewing ? null : chosen?.effects} />
        </div>
      </div>
    )
  }

  // ── Board view ─────────────────────────────────────────────────────────────
  return (
    <>
      <div style={{ minHeight: '100vh', background: '#f4f5f7', fontFamily: '"Droid Sans", sans-serif', filter: showSlack ? 'blur(2px) brightness(.7)' : 'none', transition: 'filter .3s', pointerEvents: showSlack ? 'none' : 'auto' }}>
        <GameNav
          crumb={`Sprint ${currentStage + 1} — ${STAGES[currentStage]}`}
          dayLabel={`Sprint ${currentStage + 1} of 5`}
          onRestart={handleRestart}
        />
        <div className="pm-game-wrap" style={{ maxWidth: 980, margin: '0 auto', padding: '34px 24px 60px', display: 'grid', gridTemplateColumns: '1fr 260px', gap: 28, alignItems: 'start' }}>
          <JiraBoard
            stageIdx={currentStage}
            stageCards={currentStageCards}
            doneSet={doneSet}
            onCardClick={handleCardClick}
          />
          <StatRail stats={stats} effects={null} />
        </div>
      </div>
      {showSlack && (
        <div style={{ position: 'fixed', inset: 0, zIndex: 50, pointerEvents: 'auto' }}>
          <SlackModal
            card={pendingLegendary}
            onChoice={handleLegendaryChoice}
            chosen={chosen}
            onContinue={handleLegendaryContinue}
          />
        </div>
      )}
    </>
  )
}
