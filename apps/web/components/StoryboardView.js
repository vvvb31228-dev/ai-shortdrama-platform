'use client';

import { useState } from 'react';
import { Film, Image, Video, Plus, RefreshCw, CheckCircle, AlertCircle, Play } from 'lucide-react';

export default function StoryboardView({ project }) {
  const scenes = project.scenes || [];
  const [allShots] = useState(project.storyboard || []);

  return (
    <div className="space-y-4">
      <h3 className="text-sm font-semibold" style={{ color: '#e2e8f0' }}>分镜视图</h3>

      {scenes.length === 0 ? (
        <div className="text-center py-12 rounded-2xl" style={{ backgroundColor: '#12121a', border: '1px solid #1a1a26' }}>
          <Film size={40} style={{ color: '#2a2a3a', margin: '0 auto 12px' }} />
          <p className="text-sm" style={{ color: '#6b7280' }}>还没有场景和分镜</p>
          <p className="text-xs mt-1" style={{ color: '#4b5563' }}>请先在场景管理中创建场景</p>
        </div>
      ) : (
        scenes.map((scene) => {
          const shots = allShots.filter(s => s.sceneId === scene.id) || [];
          return (
            <div key={scene.id} className="p-4 rounded-2xl" style={{ backgroundColor: '#12121a', border: '1px solid #1a1a26' }}>
              <div className="flex items-center justify-between mb-3">
                <h4 className="text-sm font-medium" style={{ color: '#e2e8f0' }}>{scene.title}</h4>
                <span className="text-[10px] px-2 py-0.5 rounded-full" style={{ backgroundColor: 'rgba(124, 58, 237, 0.1)', color: '#a78bfa' }}>
                  {shots.length} 镜头
                </span>
              </div>

              {shots.length === 0 ? (
                <div className="text-center py-6 rounded-xl" style={{ backgroundColor: '#0a0a0f' }}>
                  <p className="text-xs" style={{ color: '#4b5563' }}>暂无分镜，请通过AI生成</p>
                </div>
              ) : (
                <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
                  {shots.map(shot => (
                    <div key={shot.idx} className="rounded-xl overflow-hidden" style={{ backgroundColor: '#0a0a0f', border: '1px solid #1a1a26' }}>
                      {/* Thumbnail */}
                      <div className="aspect-video flex items-center justify-center" style={{ backgroundColor: '#000' }}>
                        {shot.firstFrameUrl ? (
                          <img src={shot.firstFrameUrl} alt={'Shot ' + shot.idx} className="w-full h-full object-cover" />
                        ) : shot.videoUrl ? (
                          <video src={shot.videoUrl} className="w-full h-full object-cover" />
                        ) : (
                          <Image size={24} style={{ color: '#2a2a3a' }} />
                        )}
                      </div>
                      {/* Info */}
                      <div className="p-2">
                        <div className="flex items-center justify-between mb-1">
                          <span className="text-[10px] font-medium" style={{ color: '#9ca3af' }}>镜头 {shot.idx}</span>
                          {shot.status === 'completed' && <CheckCircle size={10} style={{ color: '#34d399' }} />}
                          {shot.status === 'failed' && <AlertCircle size={10} style={{ color: '#ef4444' }} />}
                          {shot.status === 'generating' && <RefreshCw size={10} className="animate-spin" style={{ color: '#a78bfa' }} />}
                        </div>
                        <p className="text-[9px] line-clamp-2" style={{ color: '#6b7280' }}>
                          {shot.visualDesc || shot.motionDesc || '无描述'}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {scene.description && (
                <p className="text-xs mt-3 p-2 rounded-lg" style={{ backgroundColor: '#0a0a0f', color: '#6b7280' }}>
                  📝 {scene.description}
                </p>
              )}
            </div>
          );
        })
      )}
    </div>
  );
}
