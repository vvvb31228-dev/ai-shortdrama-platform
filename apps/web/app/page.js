'use client';

import { useState, useEffect, useRef } from 'react';
import IdeaForm from '../components/IdeaForm';
import PipelineProgress from '../components/PipelineProgress';
import VideoResult from '../components/VideoResult';
import ProjectList from '../components/ProjectList';
import CharacterWorkshop from '../components/CharacterWorkshop';
import SceneManager from '../components/SceneManager';
import StoryboardView from '../components/StoryboardView';
import { Film, Menu, X, Clapperboard, Users, Layout, Scissors, Sparkles, Smartphone, Monitor, Globe } from 'lucide-react';

export default function HomePage() {
  const [activeTab, setActiveTab] = useState('create'); // create | projects | characters | scenes | storyboard
  const [jobId, setJobId] = useState(null);
  const [showMobileMenu, setShowMobileMenu] = useState(false);
  const [projects, setProjects] = useState([]);
  const [selectedProject, setSelectedProject] = useState(null);

  // Load projects on mount
  useEffect(() => {
    fetchProjects();
  }, []);

  const fetchProjects = async () => {
    try {
      const res = await fetch('/api/projects');
      if (res.ok) {
        const data = await res.json();
        setProjects(data || []);
      }
    } catch (e) {
      // API not running yet
    }
  };

  const handleGenerate = async (formData) => {
    try {
      const res = await fetch('/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          idea: formData.idea,
          user_requirement: formData.userRequirement,
          style: formData.style,
          mode: formData.mode,
          script: formData.script,
        }),
      });
      if (!res.ok) {
        const err = await res.json();
        throw new Error(err.detail || '生成失败');
      }
      const data = await res.json();
      setJobId(data.job_id);
      setActiveTab('result');
    } catch (err) {
      alert('生成失败: ' + err.message);
    }
  };

  const handleProjectSelect = (project) => {
    setSelectedProject(project);
    setActiveTab('characters');
  };

  const navItems = [
    { id: 'create', label: 'AI创作', icon: Sparkles },
    { id: 'projects', label: '项目', icon: Clapperboard },
    { id: 'characters', label: '角色', icon: Users },
    { id: 'scenes', label: '场景', icon: Layout },
    { id: 'storyboard', label: '分镜', icon: Film },
  ];

  const renderContent = () => {
    // Remove the switch for the hover-based tab system
    return null;
  };

  return (
    <div className="min-h-screen" style={{ backgroundColor: '#0a0a0f' }}>
      {/* Mobile Nav */}
      <div
        className="md:hidden fixed bottom-0 left-0 right-0 z-50"
        style={{ backgroundColor: '#12121a', borderTop: '1px solid #1a1a26' }}
      >
        <div className="flex justify-around py-2">
          {navItems.map(item => (
            <button
              key={item.id}
              onClick={() => { setActiveTab(item.id); setShowMobileMenu(false); }}
              className="flex flex-col items-center gap-0.5 px-2 py-1 rounded-lg transition-colors"
              style={{
                color: activeTab === item.id ? '#a78bfa' : '#6b7280',
              }}
            >
              <item.icon size={18} />
              <span className="text-[10px]">{item.label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Desktop Sidebar */}
      <aside
        className="hidden md:flex fixed left-0 top-0 bottom-0 w-16 flex-col items-center py-6 gap-6 z-40"
        style={{ backgroundColor: '#12121a', borderRight: '1px solid #1a1a26' }}
      >
        <div className="mb-4 p-2 rounded-xl" style={{ backgroundColor: 'rgba(124, 58, 237, 0.15)' }}>
          <Clapperboard size={24} style={{ color: '#a78bfa' }} />
        </div>
        {navItems.map(item => (
          <button
            key={item.id}
            onClick={() => setActiveTab(item.id)}
            className="p-2.5 rounded-xl transition-all relative group"
            style={{
              backgroundColor: activeTab === item.id ? 'rgba(124, 58, 237, 0.15)' : 'transparent',
              color: activeTab === item.id ? '#a78bfa' : '#6b7280',
            }}
            title={item.label}
          >
            <item.icon size={20} />
            <span className="absolute left-full ml-3 px-2 py-1 rounded text-xs whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity"
              style={{ backgroundColor: '#1a1a26', color: '#e2e8f0' }}>
              {item.label}
            </span>
          </button>
        ))}
        <div className="mt-auto flex flex-col gap-2">
          <div className="p-2 rounded-lg cursor-pointer opacity-50 hover:opacity-100 transition-opacity"
            title="PC端 (Electron)" style={{ color: '#6b7280' }}>
            <Monitor size={18} />
          </div>
          <div className="p-2 rounded-lg cursor-pointer opacity-50 hover:opacity-100 transition-opacity"
            title="手机APP" style={{ color: '#6b7280' }}>
            <Smartphone size={18} />
          </div>
          <div className="p-2 rounded-lg cursor-pointer opacity-50 hover:opacity-100 transition-opacity"
            title="H5" style={{ color: '#6b7280' }}>
            <Globe size={18} />
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="md:ml-16 pb-20 md:pb-0 min-h-screen">
        <div className="max-w-6xl mx-auto px-4 md:px-8 py-6">
          {/* Header */}
          <div className="mb-8 text-center md:text-left">
            <h1 className="text-xl md:text-2xl font-bold" style={{ color: '#e2e8f0' }}>
              🎬 AI短剧漫剧平台
            </h1>
            <p className="text-sm mt-1" style={{ color: '#6b7280' }}>
              从创意到成片 · 一键生成 · 三端互通
            </p>
          </div>

          {/* Tab Content */}
          <div className="space-y-6">
            {activeTab === 'create' && (
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div>
                  <IdeaForm onSubmit={handleGenerate} />
                </div>
                <div>
                  <div className="p-6 rounded-2xl" style={{ backgroundColor: '#12121a', border: '1px solid #1a1a26' }}>
                    <h3 className="text-sm font-semibold mb-4" style={{ color: '#e2e8f0' }}>
                      创作流程
                    </h3>
                    <div className="space-y-4">
                      {[
                        { icon: Sparkles, title: '输入创意', desc: '输入你的短剧创意或直接粘贴小说', color: '#a78bfa' },
                        { icon: Users, title: '角色设计', desc: 'AI自动提取角色，生成三视图', color: '#34d399' },
                        { icon: Layout, title: '场景分镜', desc: '自动拆分剧本为镜头画面', color: '#f472b6' },
                        { icon: Scissors, title: '智能剪辑', desc: 'AI自动合成视频，添加字幕配音', color: '#fbbf24' },
                      ].map((step, i) => (
                        <div key={i} className="flex items-center gap-3 p-3 rounded-xl" style={{ backgroundColor: '#0a0a0f' }}>
                          <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ backgroundColor: `${step.color}20` }}>
                            <step.icon size={16} style={{ color: step.color }} />
                          </div>
                          <div>
                            <div className="text-sm font-medium" style={{ color: '#e2e8f0' }}>{step.title}</div>
                            <div className="text-xs" style={{ color: '#6b7280' }}>{step.desc}</div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'result' && jobId && <PipelineProgress jobId={jobId} />}
            {activeTab === 'result' && !jobId && (
              <div className="text-center py-12" style={{ color: '#6b7280' }}>
                请先在"AI创作"页面提交创意
              </div>
            )}

            {activeTab === 'projects' && (
              <ProjectList projects={projects} onSelect={handleProjectSelect} onRefresh={fetchProjects} />
            )}

            {activeTab === 'characters' && selectedProject && (
              <CharacterWorkshop project={selectedProject} />
            )}
            {activeTab === 'characters' && !selectedProject && (
              <div className="text-center py-12" style={{ color: '#6b7280' }}>
                请先在"项目"页面选择项目
              </div>
            )}

            {activeTab === 'scenes' && selectedProject ? (
              <SceneManager project={selectedProject} />
            ) : activeTab === 'scenes' && (
              <div className="text-center py-12" style={{ color: '#6b7280' }}>
                请先在"项目"页面选择项目
              </div>
            )}

            {activeTab === 'storyboard' && selectedProject ? (
              <StoryboardView project={selectedProject} />
            ) : activeTab === 'storyboard' && (
              <div className="text-center py-12" style={{ color: '#6b7280' }}>
                请先在"项目"页面选择项目
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
