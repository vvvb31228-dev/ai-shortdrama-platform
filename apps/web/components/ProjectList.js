'use client';

import { useState } from 'react';
import { Clapperboard, Plus, Trash2, ExternalLink, Clock, Film, Users, Layout } from 'lucide-react';

const STATUS_MAP = {
  draft: { label: '草稿', color: '#6b7280' },
  script_done: { label: '剧本完成', color: '#a78bfa' },
  characters_done: { label: '角色就绪', color: '#34d399' },
  storyboard_done: { label: '分镜完成', color: '#f472b6' },
  video_done: { label: '视频完成', color: '#fbbf24' },
  completed: { label: '已完成', color: '#10b981' },
};

export default function ProjectList({ projects, onSelect, onRefresh }) {
  const [showCreate, setShowCreate] = useState(false);
  const [title, setTitle] = useState('');
  const [idea, setIdea] = useState('');
  const [genre, setGenre] = useState('剧情');

  const createProject = async () => {
    try {
      const res = await fetch('/api/projects', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ title, idea, genre }),
      });
      if (res.ok) {
        setShowCreate(false);
        setTitle('');
        setIdea('');
        onRefresh();
      }
    } catch (e) {}
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="text-sm font-semibold" style={{ color: '#e2e8f0' }}>我的项目</h3>
        <button
          onClick={() => setShowCreate(!showCreate)}
          className="px-3 py-1.5 rounded-lg text-xs font-medium flex items-center gap-1.5 transition-all"
          style={{ backgroundColor: 'rgba(124, 58, 237, 0.15)', color: '#a78bfa', border: '1px solid rgba(124, 58, 237, 0.3)' }}
        >
          <Plus size={14} /> 新建项目
        </button>
      </div>

      {/* Create Form */}
      {showCreate && (
        <div className="p-4 rounded-2xl space-y-3" style={{ backgroundColor: '#12121a', border: '1px solid #1a1a26' }}>
          <input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="项目名称"
            style={{
              backgroundColor: '#0a0a0f', border: '1px solid #22223a', borderRadius: '10px',
              color: '#e2e8f0', padding: '10px 14px', width: '100%', outline: 'none', fontSize: '14px',
            }}
          />
          <textarea
            value={idea}
            onChange={(e) => setIdea(e.target.value)}
            placeholder="简短的创意描述"
            rows={3}
            style={{
              backgroundColor: '#0a0a0f', border: '1px solid #22223a', borderRadius: '10px',
              color: '#e2e8f0', padding: '10px 14px', width: '100%', outline: 'none', fontSize: '14px', resize: 'vertical',
            }}
          />
          <div className="flex gap-2">
            <select
              value={genre}
              onChange={(e) => setGenre(e.target.value)}
              style={{
                backgroundColor: '#0a0a0f', border: '1px solid #22223a', borderRadius: '10px',
                color: '#e2e8f0', padding: '10px 14px', outline: 'none', fontSize: '14px', flex: 1,
              }}
            >
              {['剧情', '爱情', '悬疑', '喜剧', '科幻', '古装', '奇幻', '恐怖'].map(g => (
                <option key={g} value={g}>{g}</option>
              ))}
            </select>
            <button
              onClick={createProject}
              disabled={!title.trim()}
              className="px-4 rounded-xl text-sm font-medium"
              style={{ backgroundColor: '#7c3aed', color: '#fff', opacity: title.trim() ? 1 : 0.5, cursor: title.trim() ? 'pointer' : 'not-allowed' }}
            >
              创建
            </button>
          </div>
        </div>
      )}

      {/* Project List */}
      {projects.length === 0 ? (
        <div className="text-center py-12 rounded-2xl" style={{ backgroundColor: '#12121a', border: '1px solid #1a1a26' }}>
          <Clapperboard size={40} style={{ color: '#2a2a3a', margin: '0 auto 12px' }} />
          <p className="text-sm" style={{ color: '#6b7280' }}>还没有项目</p>
          <p className="text-xs mt-1" style={{ color: '#4b5563' }}>点击上方按钮创建</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {projects.map(project => {
            const statusInfo = STATUS_MAP[project.status] || { label: '未知', color: '#6b7280' };
            return (
              <div
                key={project.id}
                className="p-4 rounded-2xl cursor-pointer transition-all hover:scale-[1.02]"
                style={{ backgroundColor: '#12121a', border: '1px solid #1a1a26' }}
                onClick={() => onSelect(project)}
              >
                <div className="flex items-start justify-between">
                  <div>
                    <h4 className="text-sm font-medium" style={{ color: '#e2e8f0' }}>{project.title}</h4>
                    <p className="text-xs mt-1" style={{ color: '#6b7280' }}>{project.genre}</p>
                  </div>
                  <span className="text-[10px] px-2 py-0.5 rounded-full" style={{ backgroundColor: statusInfo.color + '20', color: statusInfo.color }}>
                    {statusInfo.label}
                  </span>
                </div>
                <p className="text-xs mt-2 line-clamp-2" style={{ color: '#4b5563' }}>{project.idea}</p>
                <div className="flex gap-3 mt-3 text-[10px]" style={{ color: '#4b5563' }}>
                  <span><Users size={10} style={{ display: 'inline', marginRight: 2 }} />{project.characters?.length || 0} 角色</span>
                  <span><Layout size={10} style={{ display: 'inline', marginRight: 2 }} />{project.scenes?.length || 0} 场景</span>
                  <span><Film size={10} style={{ display: 'inline', marginRight: 2 }} />{project.storyboard?.length || 0} 分镜</span>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
