import { useState } from "react";
import { Helmet } from "react-helmet";

export default function VoiceOverSite() {
  const [activeTab, setActiveTab] = useState("animation");
  const [transitioning, setTransitioning] = useState(false);

  const enterUniverse = () => {
    const whoosh = new Audio("/whoosh.mp3");
    whoosh.volume = 0.6;
    whoosh.play().catch(() => {});

    setTransitioning(true);
    setTimeout(() => {
      document.getElementById("demo")?.scrollIntoView({ behavior: "smooth" });
    }, 200);

    setTimeout(() => setTransitioning(false), 900);
  };

  return (
    <>
      <Helmet>
        <title>Simon Whatley | Anime & Video Game Voice Actor</title>
        <meta name="description" content="Simon Whatley is a professional anime, animation, and video game voice actor specializing in high-energy shonen protagonists, villains, and cinematic character performances." />
        <meta name="keywords" content="Simon Whatley, voice actor, anime voice actor, video game voice actor, animation voice over, English dub voice actor" />
        <meta name="author" content="Simon Whatley" />
        <meta property="og:title" content="Simon Whatley | Anime & Video Game Voice Actor" />
        <meta property="og:description" content="High-energy anime and video game voice acting demos featuring shonen leads, villains, and cinematic characters." />
        <meta property="og:image" content="/IMG_6436.jpeg" />
        <meta property="og:type" content="website" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Simon Whatley | Voice Actor" />
        <meta name="twitter:description" content="Anime, animation, and video game voice actor demos." />
        <meta name="twitter:image" content="/IMG_6436.jpeg" />
      </Helmet>
      <div className="min-h-screen bg-black text-white">Your full site content here</div>
    </>
  );
}
