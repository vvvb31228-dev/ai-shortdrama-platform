'use client';

import { useState } from 'react';
import { Download, Play, Pause, ExternalLink, CheckCircle, Share2, Trash2 } from 'lucide-react';

export default function VideoResult({ videoUrl, jobId }) {
  const [isPlaying, setIsPlaying] = useState(false);

  const fullUrl = videoUrl.startsWith('http') ? videoUrl : '/api' + videoUrl;

  const handleDownload = () => {
    const a = document.createElement('a');
    a.href = fullUrl;
    a.download = 'ai-drama-' + jobId + '.mp4';
    a.click();
  };

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: 'AI短剧 - ' + jobId,
          text: '看我AI生成的短剧！',
          url: fullUrl,
        });
      } catch (e) {}
    } else {
      await navigator.clipboard.writeText(fullUrl);
      alert('链接已复制到剪贴板');
    }
  };

  return (
    <div className="rounded-2xl overflow-hidden" style={{
      backgroundColor: '#12121a',
      border: '1px solid rgba(124, 58, 237, 0.3)',
      boxShadow: '0 0 40px rgba(124, 58, 237, 0.1)',
    }}>
      {/* Header */}
      <div className="px-5 py-4 flex items-center gap-3" style={{ borderBottom: '1px solid #1a1a26' }}>
        <div className="w-8 h-8 rounded-full flex items-center justify-center" style={{ backgroundColor: 'rgba(124, 58, 237, 0.2)' }}>
          <CheckCircle size={16} style={{ color: '#a78bfa' }} />
        </div>
        <div>
          <h2 className="text-sm font-semibold" style={{ color: '#e2e8f0' }}>视频已就绪</h2>
          <p className="text-xs" style={{ color: '#6b7280' }}>AI短剧智能生成</p>
        </div>
      </div>

      {/* Video Player */}
      <div className="relative" style={{ backgroundColor: '#000' }}>
        <video
          controls
          className="w-full"
          style={{ maxHeight: '480px', aspectRatio: '16/9' }}
          src={fullUrl}
          onPlay={() => setIsPlaying(true)}
          onPause={() => setIsPlaying(false)}
        >
          您的浏览器不支持视频播放
        </video>
      </div>

      {/* Actions */}
      <div className="px-5 py-4 flex gap-3">
        <button
          onClick={handleDownload}
          className="flex-1 py-2.5 rounded-xl text-sm font-medium flex items-center justify-center gap-2 transition-all"
          style={{ backgroundColor: '#7c3aed', color: '#fff' }}
        >
          <Download size={16} /> 下载视频
        </button>
        <button
          onClick={handleShare}
          className="py-2.5 px-4 rounded-xl text-sm transition-all"
          style={{ backgroundColor: '#1a1a26', color: '#9ca3af', border: '1px solid #2a2a3a' }}
        >
          <Share2 size={16} />
        </button>
        <a
          href={fullUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="py-2.5 px-4 rounded-xl text-sm transition-all flex items-center"
          style={{ backgroundColor: '#1a1a26', color: '#9ca3af', border: '1px solid #2a2a3a' }}
        >
          <ExternalLink size={16} />
        </a>
      </div>
    </div>
  );
}
