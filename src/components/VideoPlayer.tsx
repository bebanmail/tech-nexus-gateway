import { useState } from 'react';
import { Play, Pause } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface VideoPlayerProps {
  youtubeUrl: string;
  title: string;
  description: string;
}

const VideoPlayer = ({ youtubeUrl, title, description }: VideoPlayerProps) => {
  const [isPlaying, setIsPlaying] = useState(false);

  const handlePlay = () => {
    setIsPlaying(true);
  };

  const handlePause = () => {
    setIsPlaying(false);
  };

  // Extract video ID from YouTube URL
  const getVideoId = (url: string) => {
    const match = url.match(/(?:youtube\.com\/embed\/|youtu\.be\/|youtube\.com\/watch\?v=)([^&\n?#]+)/);
    return match ? match[1] : '';
  };

  const videoId = getVideoId(youtubeUrl);
  const embedUrl = `https://www.youtube.com/embed/${videoId}?autoplay=${isPlaying ? 1 : 0}&rel=0&modestbranding=1`;

  return (
    <div className="w-full max-w-4xl mx-auto">
      {/* Video Container */}
      <div className="relative aspect-video bg-black rounded-2xl overflow-hidden shadow-2xl">
        {!isPlaying ? (
          // Play Button Overlay
          <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
            <div className="text-center">
              <Button
                size="lg"
                className="btn-nexus group shadow-glow mb-4"
                onClick={handlePlay}
              >
                <Play size={24} className="mr-2" />
                Play Video
              </Button>
              <p className="text-white/70 text-sm">
                Click to watch our technology in action
              </p>
            </div>
          </div>
        ) : (
          // Pause Button (floating)
          <Button
            size="sm"
            variant="outline"
            className="absolute top-4 right-4 bg-black/50 border-white/20 text-white hover:bg-black/70 z-10"
            onClick={handlePause}
          >
            <Pause size={16} />
          </Button>
        )}
        
        {/* YouTube iframe */}
        <iframe
          src={embedUrl}
          title={title}
          className="w-full h-full"
          frameBorder="0"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        />
      </div>
    </div>
  );
};

export default VideoPlayer;
