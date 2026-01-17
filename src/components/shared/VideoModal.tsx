
import { X } from "lucide-react";
import { useEffect } from "react";

interface VideoModalProps {
    isOpen: boolean;
    onClose: () => void;
    videoUrl?: string; // Can be a .mp4, .webm, or even a .gif/.webp for now
}

export function VideoModal({ isOpen, onClose, videoUrl }: VideoModalProps) {

    // Close on Escape key
    useEffect(() => {
        const handleKeyDown = (e: KeyboardEvent) => {
            if (e.key === 'Escape') onClose();
        };
        if (isOpen) {
            window.addEventListener('keydown', handleKeyDown);
            document.body.style.overflow = 'hidden'; // Prevent scrolling
        } else {
            document.body.style.overflow = 'unset';
        }
        return () => {
            window.removeEventListener('keydown', handleKeyDown);
            document.body.style.overflow = 'unset';
        };
    }, [isOpen, onClose]);

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 backdrop-blur-md animate-in fade-in duration-300 p-4">
            {/* Close Button */}
            <button
                onClick={onClose}
                className="absolute top-6 right-6 p-2 text-gray-400 hover:text-white bg-white/10 hover:bg-white/20 rounded-full transition-colors z-50"
            >
                <X className="w-8 h-8" />
            </button>

            {/* Modal Content */}
            <div className="relative w-full max-w-6xl aspect-video bg-black rounded-2xl overflow-hidden border border-white/10 shadow-2xl shadow-industrial-orange/20 animate-in zoom-in-95 duration-300">
                {videoUrl ? (
                    // We use an img tag if it's a webp/gif for loop, or video if standard video.
                    // For this task, we assume the user might provide a video later, but we use an img (webp) for the generated artifact.
                    videoUrl.endsWith('.mp4') || videoUrl.endsWith('.webm') ? (
                        <video
                            src={videoUrl}
                            className="w-full h-full object-contain"
                            controls
                            autoPlay
                            muted
                            loop
                        />
                    ) : (
                        <img
                            src={videoUrl}
                            alt="Demo Dashboard"
                            className="w-full h-full object-contain"
                        />
                    )
                ) : (
                    <div className="w-full h-full flex flex-col items-center justify-center text-gray-500">
                        <p>Video de demostración no disponible.</p>
                    </div>
                )}

                {/* Overlay Text (Optional) */}
                <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-black/90 to-transparent">
                    <h3 className="text-white text-xl font-bold">Portal Cliente "Manifold"</h3>
                    <p className="text-gray-300 text-sm">Visualización en tiempo real de avance, presupuesto y documentación.</p>
                </div>
            </div>

            {/* Backdrop Click to Close */}
            <div className="absolute inset-0 -z-10" onClick={onClose} />
        </div>
    );
}
