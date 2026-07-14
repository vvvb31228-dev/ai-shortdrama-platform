'use client';

import { useState } from 'react';
import { Layout, Plus, Trash2, Sun, Moon, MapPin, Clock, Edit3 } from 'lucide-react';

const TIMES = ['白天', '夜晚', '黄昏', '黎明', '室内'];
const LOCATIONS = ['室内', '室外', '城市', '乡村', '森林', '海边', '太空', '古代', '未来'];

export default function SceneManager({ project }) {
  const [scenes, setScenes] = useState(project.scenes || []);
  const [showAdd, setShowAdd] = useState(false);
  const [newScene, setNewScene] = useState({
    title: '', location: '室内', time_of_day: '白天', description: '', characters: ''
  });

  const addScene = async () => {
    if (!newScene.title.trim()) return;
    try {
      const res = await fetch('/api/scenes', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          project_id: project.id,
          idx: scenes.length + 1,
          title: newScene.title,
          location: newScene.location,
          time_of_day: newScene.time_of_day,
          description: newScene.description,
          characters: newScene.characters.split(',').map(s => s.trim()).filter(Boolean),
        }),
      });
      if (res.ok) {
        const scene = await res.json();
        setScenes([...scenes, scene]);
        setShowAdd(false);
        setNewScene({ title: '', location: '室内', time_of_day: '白天', description: '', characters: '' });
      }
    } catch (e) {}
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="text-sm font-semibold" style={{ color: '#e2e8f0' }}>场景管理</h3>
        <button
          onClick={() => setShowAdd(!showAdd)}
          className="px-3 py-1.5 rounded-lg text-xs font-medium flex items-center gap-1.5"
          style={{ backgroundColor: 'rgba(124, 58, 237, 0.15)', color: '#a78bfa', border: '1px solid rgba(124, 58, 237, 0.3)' }}
        >
          <Plus size={14} /> 添加场景
        </button>
      </div>

      {showAdd && (
        <div className="p-4 rounded-2xl space-y-3" style={{ backgroundColor: '#12121a', border: '1px solid #1a1a26' }}>
          <input
            value={newScene.title}
            onChange={(e) => setNewScene({ ...newScene, title: e.target.value })}
            placeholder="场景标题"
            className="w-full px-3 py-2 rounded-lg text-sm"
            style={{ backgroundColor: '#0a0a0f', border: '1px solid #22223a', color: '#e2e8f0', outline: 'none' }}
          />
          <div className="grid grid-cols-2 gap-2">
            <select
              value={newScene.location}
              onChange={(e) => setNewScene({ ...newScene, location: e.target.value })}
              className="px-3 py-2 rounded-lg text-sm"
              style={{ backgroundColor: '#0a0a0f', border: '1px solid #22223a', color: '#e2e8f0', outline: 'none' }}
            >
              {LOCATIONS.map(l => <option key={l} value={l}>{l}</option>)}
            </select>
            <select
              value={newScene.time_of_day}
              onChange={(e) => setNewScene({ ...newScene, time_of_day: e.target.value })}
              className="px-3 py-2 rounded-lg text-sm"
              style={{ backgroundColor: '#0a0a0f', border: '1px solid #22223a', color: '#e2e8f0', outline: 'none' }}
            >
              {TIMES.map(t => <option key={t} value={t}>{t}</option>)}
            </select>
          </div>
          <textarea
            value={newScene.description}
            onChange={(e) => setNewScene({ ...newScene, description: e.target.value })}
            placeholder="场景描述..."
            rows={3}
            className="w-full px-3 py-2 rounded-lg text-sm"
            style={{ backgroundColor: '#0a0a0f', border: '1px solid #22223a', color: '#e2e8f0', outline: 'none', resize: 'vertical' }}
          />
          <input
            value={newScene.characters}
            onChange={(e) => setNewScene({ ...newScene, characters: e.target.value })}
            placeholder="出场角色（逗号分隔）"
            className="w-full px-3 py-2 rounded-lg text-sm"
            style={{ backgroundColor: '#0a0a0f', border: '1px solid #22223a', color: '#e2e8f0', outline: 'none' }}
          />
          <button
            onClick={addScene}
            disabled={!newScene.title.trim()}
            className="w-full py-2 rounded-xl text-sm font-medium"
            style={{ backgroundColor: '#7c3aed', color: '#fff', opacity: newScene.title.trim() ? 1 : 0.5 }}
          >
            添加场景
          </button>
        </div>
      )}

      {scenes.length === 0 ? (
        <div className="text-center py-12 rounded-2xl" style={{ backgroundColor: '#12121a', border: '1px solid #1a1a26' }}>
          <Layout size={40} style={{ color: '#2a2a3a', margin: '0 auto 12px' }} />
          <p className="text-sm" style={{ color: '#6b7280' }}>还没有场景</p>
        </div>
      ) : (
        <div className="space-y-2">
          {scenes.map((scene, i) => (
            <div key={scene.id} className="p-4 rounded-2xl" style={{ backgroundColor: '#12121a', border: '1px solid #1a1a26' }}>
              <div className="flex items-center gap-3">
                <div className="w-7 h-7 rounded-lg flex items-center justify-center text-xs font-bold"
                  style={{ backgroundColor: 'rgba(124, 58, 237, 0.15)', color: '#a78bfa' }}>
                  {i + 1}
                </div>
                <div className="flex-1">
                  <h4 className="text-sm font-medium" style={{ color: '#e2e8f0' }}>{scene.title}</h4>
                  <div className="flex gap-3 text-[10px] mt-0.5" style={{ color: '#6b7280' }}>
                    <span><MapPin size={10} style={{ display: 'inline', marginRight: 2 }} />{scene.location}</span>
                    <span>{scene.time_of_day === '夜晚' ? <Moon size={10} /> : <Sun size={10} />} {scene.time_of_day}</span>
                    {scene.characters?.length > 0 && <span>👥 {scene.characters.join(', ')}</span>}
                  </div>
                </div>
                <span className="text-[10px] px-2 py-0.5 rounded-full" style={{ backgroundColor: 'rgba(52, 211, 153, 0.1)', color: '#34d399' }}>
                  {scene.storyboard_shots?.length || 0} 镜
                </span>
              </div>
              {scene.description && (
                <p className="text-xs mt-2 ml-10" style={{ color: '#4b5563' }}>{scene.description}</p>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
