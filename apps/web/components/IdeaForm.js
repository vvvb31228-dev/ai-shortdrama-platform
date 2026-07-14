'use client';

import { useState } from 'react';
import { Sparkles, Loader2, Film, BookOpen, Wand2, MessageSquare } from 'lucide-react';

const STYLES = [
  { value: 'Cinematic', label: '电影质感', desc: '史诗电影级画面' },
  { value: 'Realistic', label: '写实', desc: '真实自然' },
  { value: 'Anime', label: '动漫', desc: '日系动漫风格' },
  { value: 'Fantasy', label: '奇幻', desc: '魔幻奇幻风格' },
  { value: 'Comic', label: '漫剧', desc: '漫画分镜风格' },
];

const MODES = [
  { value: 'idea2video', label: '创意→视频', desc: 'AI全自动：剧本→角色→分镜→视频' },
  { value: 'script2video', label: '剧本→视频', desc: '提供剧本，AI生成视觉内容和视频' },
  { value: 'comic2video', label: '小说→漫剧', desc: '小说文本直接转为漫画分镜视频' },
];

export default function IdeaForm({ onSubmit, isSubmitting, jobId }) {
  const [idea, setIdea] = useState('');
  const [userRequirement, setUserRequirement] = useState('');
  const [style, setStyle] = useState('Cinematic');
  const [mode, setMode] = useState('idea2video');
  const [script, setScript] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (mode !== 'script2video' && !idea.trim()) return;
    if (mode === 'script2video' && !script.trim()) return;
    onSubmit({
      idea: idea.trim(),
      userRequirement: userRequirement.trim(),
      style,
      mode,
      script: script.trim(),
    });
  };

  const inputStyle = {
    backgroundColor: '#12121a',
    border: '1px solid #22223a',
    borderRadius: '12px',
    color: '#e2e8f0',
    padding: '12px 16px',
    width: '100%',
    outline: 'none',
    fontSize: '14px',
    fontFamily: 'inherit',
  };

  const labelStyle = { color: '#9ca3af', fontSize: '13px', fontWeight: 500, marginBottom: '6px', display: 'block' };

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      {/* Mode Selector */}
      <div className="grid grid-cols-3 gap-2">
        {MODES.map(m => (
          <button
            key={m.value}
            type="button"
            onClick={() => setMode(m.value)}
            className="p-3 rounded-xl text-center transition-all"
            style={{
              backgroundColor: mode === m.value ? 'rgba(124, 58, 237, 0.15)' : '#12121a',
              border: mode === m.value ? '1px solid rgba(124, 58, 237, 0.4)' : '1px solid #1a1a26',
              color: mode === m.value ? '#a78bfa' : '#6b7280',
            }}
          >
            <div className="text-xs font-medium">{m.label}</div>
            <div className="text-[10px] mt-0.5 opacity-70">{m.desc}</div>
          </button>
        ))}
      </div>

      {mode !== 'script2video' ? (
        <>
          <div>
            <label style={labelStyle}>
              <Sparkles size={12} style={{ marginRight: 4 }} />
              创意 / 小说内容
            </label>
            <textarea
              value={idea}
              onChange={(e) => setIdea(e.target.value)}
              placeholder="描述你的短剧创意，或粘贴小说内容..."
              rows={6}
              style={{ ...inputStyle, resize: 'vertical', minHeight: '120px' }}
            />
            <div style={{ color: '#4b5563', fontSize: '11px', marginTop: 4, textAlign: 'right' }}>
              {idea.length} 字
            </div>
          </div>
        </>
      ) : (
        <div>
          <label style={labelStyle}>
            <BookOpen size={12} style={{ marginRight: 4 }} />
            剧本内容
          </label>
          <textarea
            value={script}
            onChange={(e) => setScript(e.target.value)}
            placeholder="粘贴你的剧本内容，包含场景描述和对白..."
            rows={6}
            style={{ ...inputStyle, resize: 'vertical', minHeight: '120px' }}
          />
        </div>
      )}

      <div>
        <label style={labelStyle}>
          <MessageSquare size={12} style={{ marginRight: 4 }} />
          额外要求（可选）
        </label>
        <input
          type="text"
          value={userRequirement}
          onChange={(e) => setUserRequirement(e.target.value)}
          placeholder="风格、时长、角色设定等特殊要求"
          style={inputStyle}
        />
      </div>

      {/* Style Selector */}
      <div>
        <label style={labelStyle}>
          <Wand2 size={12} style={{ marginRight: 4 }} />
          视觉风格
        </label>
        <div className="flex flex-wrap gap-2">
          {STYLES.map(s => (
            <button
              key={s.value}
              type="button"
              onClick={() => setStyle(s.value)}
              className="px-3 py-1.5 rounded-lg text-xs transition-all"
              style={{
                backgroundColor: style === s.value ? 'rgba(124, 58, 237, 0.15)' : '#12121a',
                border: style === s.value ? '1px solid rgba(124, 58, 237, 0.4)' : '1px solid #1a1a26',
                color: style === s.value ? '#a78bfa' : '#9ca3af',
              }}
            >
              {s.label}
            </button>
          ))}
        </div>
      </div>

      <button
        type="submit"
        disabled={isSubmitting || (mode !== 'script2video' && !idea.trim()) || (mode === 'script2video' && !script.trim())}
        className="w-full py-3 rounded-xl font-medium text-sm flex items-center justify-center gap-2 transition-all"
        style={{
          backgroundColor: isSubmitting ? '#374151' : '#7c3aed',
          color: '#fff',
          opacity: isSubmitting ? 0.7 : 1,
          cursor: isSubmitting ? 'not-allowed' : 'pointer',
        }}
      >
        {isSubmitting ? (
          <><Loader2 size={16} className="animate-spin" /> 生成中...</>
        ) : (
          <><Film size={16} /> 开始创作</>
        )}
      </button>

      <p className="text-center text-[10px]" style={{ color: '#4b5563' }}>
        由 AI 驱动 · 生成可能需要 3-5 分钟
      </p>
    </form>
  );
}
