'use client';

import { useState } from 'react';
import { Users, Plus, Trash2, Image, Wand2, RefreshCw, Camera, User } from 'lucide-react';

export default function CharacterWorkshop({ project }) {
  const [characters, setCharacters] = useState(project.characters || []);
  const [showAdd, setShowAdd] = useState(false);
  const [newChar, setNewChar] = useState({ name: '', gender: '男', appearance: '', personality: '' });
  const [generatingViews, setGeneratingViews] = useState({});

  const addCharacter = async () => {
    if (!newChar.name.trim()) return;
    try {
      const res = await fetch('/api/characters', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ project_id: project.id, ...newChar }),
      });
      if (res.ok) {
        const char = await res.json();
        setCharacters([...characters, char]);
        setShowAdd(false);
        setNewChar({ name: '', gender: '男', appearance: '', personality: '' });
      }
    } catch (e) {}
  };

  const deleteCharacter = async (charId) => {
    try {
      await fetch('/api/characters/' + project.id + '/' + charId, { method: 'DELETE' });
      setCharacters(characters.filter(c => c.id !== charId));
    } catch (e) {}
  };

  const generateViews = async (charId, appearance) => {
    setGeneratingViews({ ...generatingViews, [charId]: true });
    try {
      const res = await fetch('/api/character-views/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ character_id: charId, project_id: project.id, appearance }),
      });
      if (res.ok) {
        const data = await res.json();
        setCharacters(characters.map(c => c.id === charId ? { ...c, ...data } : c));
      }
    } catch (e) {}
    setGeneratingViews({ ...generatingViews, [charId]: false });
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="text-sm font-semibold" style={{ color: '#e2e8f0' }}>角色设计工坊</h3>
        <button
          onClick={() => setShowAdd(!showAdd)}
          className="px-3 py-1.5 rounded-lg text-xs font-medium flex items-center gap-1.5"
          style={{ backgroundColor: 'rgba(124, 58, 237, 0.15)', color: '#a78bfa', border: '1px solid rgba(124, 58, 237, 0.3)' }}
        >
          <Plus size={14} /> 添加角色
        </button>
      </div>

      {/* Add Character Form */}
      {showAdd && (
        <div className="p-4 rounded-2xl space-y-3" style={{ backgroundColor: '#12121a', border: '1px solid #1a1a26' }}>
          <div className="grid grid-cols-2 gap-2">
            <div>
              <label className="text-xs" style={{ color: '#6b7280' }}>姓名</label>
              <input
                value={newChar.name}
                onChange={(e) => setNewChar({ ...newChar, name: e.target.value })}
                className="w-full mt-1 px-3 py-2 rounded-lg text-sm"
                style={{ backgroundColor: '#0a0a0f', border: '1px solid #22223a', color: '#e2e8f0', outline: 'none' }}
                placeholder="角色名"
              />
            </div>
            <div>
              <label className="text-xs" style={{ color: '#6b7280' }}>性别</label>
              <select
                value={newChar.gender}
                onChange={(e) => setNewChar({ ...newChar, gender: e.target.value })}
                className="w-full mt-1 px-3 py-2 rounded-lg text-sm"
                style={{ backgroundColor: '#0a0a0f', border: '1px solid #22223a', color: '#e2e8f0', outline: 'none' }}
              >
                <option value="男">男</option>
                <option value="女">女</option>
              </select>
            </div>
          </div>
          <div>
            <label className="text-xs" style={{ color: '#6b7280' }}>外貌描述</label>
            <input
              value={newChar.appearance}
              onChange={(e) => setNewChar({ ...newChar, appearance: e.target.value })}
              className="w-full mt-1 px-3 py-2 rounded-lg text-sm"
              style={{ backgroundColor: '#0a0a0f', border: '1px solid #22223a', color: '#e2e8f0', outline: 'none' }}
              placeholder="身高、发型、面容、体型..."
            />
          </div>
          <div>
            <label className="text-xs" style={{ color: '#6b7280' }}>性格特征</label>
            <input
              value={newChar.personality}
              onChange={(e) => setNewChar({ ...newChar, personality: e.target.value })}
              className="w-full mt-1 px-3 py-2 rounded-lg text-sm"
              style={{ backgroundColor: '#0a0a0f', border: '1px solid #22223a', color: '#e2e8f0', outline: 'none' }}
              placeholder="性格特点描述..."
            />
          </div>
          <button
            onClick={addCharacter}
            disabled={!newChar.name.trim()}
            className="w-full py-2 rounded-xl text-sm font-medium"
            style={{ backgroundColor: '#7c3aed', color: '#fff', opacity: newChar.name.trim() ? 1 : 0.5 }}
          >
            添加角色
          </button>
        </div>
      )}

      {/* Character Cards */}
      {characters.length === 0 ? (
        <div className="text-center py-12 rounded-2xl" style={{ backgroundColor: '#12121a', border: '1px solid #1a1a26' }}>
          <Users size={40} style={{ color: '#2a2a3a', margin: '0 auto 12px' }} />
          <p className="text-sm" style={{ color: '#6b7280' }}>还没有角色</p>
          <p className="text-xs mt-1" style={{ color: '#4b5563' }}>添加角色并生成三视图</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {characters.map(char => (
            <div key={char.id} className="p-4 rounded-2xl" style={{ backgroundColor: '#12121a', border: '1px solid #1a1a26' }}>
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold"
                    style={{ backgroundColor: 'rgba(124, 58, 237, 0.15)', color: '#a78bfa' }}>
                    {char.name[0]}
                  </div>
                  <div>
                    <h4 className="text-sm font-medium" style={{ color: '#e2e8f0' }}>{char.name}</h4>
                    <span className="text-[10px]" style={{ color: '#6b7280' }}>{char.gender}</span>
                  </div>
                </div>
                <button
                  onClick={() => deleteCharacter(char.id)}
                  className="p-1.5 rounded-lg"
                  style={{ color: '#ef4444' }}
                >
                  <Trash2 size={14} />
                </button>
              </div>

              {/* 3-View Grid */}
              <div className="grid grid-cols-3 gap-2 mb-3">
                {['front', 'side', 'back'].map(view => {
                  const urlKey = view + '_view_url';
                  const label = { front: '正面', side: '侧面', back: '背面' }[view];
                  return (
                    <div key={view} className="aspect-[3/4] rounded-lg flex flex-col items-center justify-center"
                      style={{ backgroundColor: '#0a0a0f', border: '1px solid #1a1a26' }}>
                      {char[urlKey] ? (
                        <img src={char[urlKey]} alt={label} className="w-full h-full object-cover rounded-lg" />
                      ) : (
                        <>
                          <Camera size={16} style={{ color: '#2a2a3a' }} />
                          <span className="text-[8px] mt-1" style={{ color: '#4b5563' }}>{label}</span>
                        </>
                      )}
                    </div>
                  );
                })}
              </div>

              <p className="text-xs mb-3" style={{ color: '#6b7280' }}>{char.appearance}</p>

              <button
                onClick={() => generateViews(char.id, char.appearance)}
                disabled={generatingViews[char.id]}
                className="w-full py-1.5 rounded-lg text-xs font-medium flex items-center justify-center gap-1"
                style={{
                  backgroundColor: generatingViews[char.id] ? '#374151' : 'rgba(124, 58, 237, 0.1)',
                  color: generatingViews[char.id] ? '#6b7280' : '#a78bfa',
                  border: '1px solid rgba(124, 58, 237, 0.3)',
                }}
              >
                {generatingViews[char.id] ? (
                  <><RefreshCw size={12} className="animate-spin" /> 生成中...</>
                ) : (
                  <><Wand2 size={12} /> 生成三视图</>
                )}
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
