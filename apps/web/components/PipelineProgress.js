'use client';

import { useState, useEffect, useRef } from 'react';
import { FileText, Users, Layout, Image, Film, Scissors, CheckCircle, Circle, Loader2, AlertCircle } from 'lucide-react';

const STAGES = [
  { id: 'screenwriter', label: '剧本', icon: FileText, range: [5, 25] },
  { id: 'characters', label: '角色', icon: Users, range: [20, 35] },
  { id: 'storyboard', label: '分镜', icon: Layout, range: [30, 45] },
  { id: 'portraits', label: '人像', icon: Image, range: [40, 55] },
  { id: 'frames', label: '画面', icon: Film, range: [50, 75] },
  { id: 'video', label: '视频', icon: VideoIcon, range: [65, 88] },
  { id: 'concat', label: '合成', icon: Scissors, range: [85, 100] },
];

function VideoIcon(props) { return <Film {...props} />; }

function getStageState(stage, progress) {
  const [start, end] = stage.range;
  if (progress >= end) return 'done';
  if (progress >= start) return 'active';
  return 'pending';
}

export default function PipelineProgress({ jobId }) {
  const [status, setStatus] = useState(null);
  const [logs, setLogs] = useState([]);
  const logsEndRef = useRef(null);

  useEffect(() => {
    if (!jobId) return;

    const fetchStatus = async () => {
      try {
        const res = await fetch('/api/jobs/' + jobId);
        if (res.ok) {
          const data = await res.json();
          setStatus(data);
          if (data.logs) setLogs(data.logs);
        }
      } catch (e) {}
    };

    fetchStatus();
    const interval = setInterval(fetchStatus, 2000);
    return () => clearInterval(interval);
  }, [jobId]);

  useEffect(() => {
    logsEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [logs]);

  if (!status) {
    return (
      <div className="flex items-center justify-center py-12">
        <Loader2 size={24} className="animate-spin" style={{ color: '#a78bfa' }} />
        <span className="ml-3 text-sm" style={{ color: '#6b7280' }}>加载中...</span>
      </div>
    );
  }

  const progress = status.progress || 0;
  const currentMessage = status.currentMessage || '处理中...';
  const finalVideoUrl = status.video_url;

  return (
    <div className="space-y-6">
      {/* Progress Card */}
      <div className="p-6 rounded-2xl" style={{ backgroundColor: '#12121a', border: '1px solid #1a1a26' }}>
        <h3 className="text-sm font-semibold mb-4" style={{ color: '#e2e8f0' }}>
          生成进度
        </h3>

        {/* Progress bar */}
        <div className="w-full h-2 rounded-full mb-6" style={{ backgroundColor: '#1a1a26' }}>
          <div
            className="h-full rounded-full transition-all duration-500 ease-out"
            style={{
              width: progress + '%',
              backgroundColor: status.status === 'failed' ? '#ef4444' : '#7c3aed',
            }}
          />
        </div>

        {/* Stage timeline */}
        <div className="space-y-3">
          {STAGES.map(stage => {
            const state = getStageState(stage, progress);
            const Icon = stage.icon;
            return (
              <div key={stage.id} className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{
                  backgroundColor: state === 'done' ? 'rgba(52, 211, 153, 0.15)' : state === 'active' ? 'rgba(124, 58, 237, 0.15)' : 'transparent',
                  border: state === 'pending' ? '1px solid #2a2a3a' : 'none',
                }}>
                  {state === 'done' ? <CheckCircle size={16} style={{ color: '#34d399' }} />
                    : state === 'active' ? <Loader2 size={14} className="animate-spin" style={{ color: '#a78bfa' }} />
                    : <Circle size={14} style={{ color: '#4b5563' }} />}
                </div>
                <span className="text-sm" style={{ color: state === 'done' ? '#34d399' : state === 'active' ? '#a78bfa' : '#4b5563' }}>
                  {stage.label}
                </span>
              </div>
            );
          })}
        </div>

        {/* Current message */}
        <div className="mt-4 p-3 rounded-xl" style={{ backgroundColor: '#0a0a0f' }}>
          <p className="text-sm" style={{ color: status.status === 'failed' ? '#ef4444' : '#9ca3af' }}>
            {status.status === 'failed' ? '❌ ' + (status.error || '生成失败') : '🔄 ' + currentMessage}
          </p>
        </div>
      </div>

      {/* Logs */}
      {logs.length > 0 && (
        <div className="p-4 rounded-2xl" style={{ backgroundColor: '#12121a', border: '1px solid #1a1a26' }}>
          <h4 className="text-xs font-medium mb-2" style={{ color: '#6b7280' }}>处理日志</h4>
          <div className="max-h-40 overflow-y-auto space-y-1">
            {logs.map((log, i) => (
              <div key={i} className="text-xs" style={{ color: '#4b5563' }}>
                <span style={{ color: '#a78bfa' }}>▶</span> {log.message}
              </div>
            ))}
            <div ref={logsEndRef} />
          </div>
        </div>
      )}

      {/* Video Result */}
      {status.status === 'completed' && finalVideoUrl && (
        <VideoResult videoUrl={finalVideoUrl} jobId={jobId} />
      )}
    </div>
  );
}
