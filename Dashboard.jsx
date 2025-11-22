import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import DressUpEditor from "./DressUpEditor";
import { CampaignRemixerDialog } from "./character-forge-main/src/components/campaign-remixer";

export default function Dashboard() {
  const [tryNowClicked, setTryNowClicked] = useState(false);
  const [activeKey, setActiveKey] = useState("dashboard");
  const location = useLocation();

  // Derive activeKey from current path so nav highlights follow route
  React.useEffect(() => {
    const p = location.pathname || "/";
    if (p.startsWith("/generations")) setActiveKey("my-generations");
    else if (p.startsWith("/video")) setActiveKey((prev) => prev.includes("video") ? prev : "text-to-video");
    else if (p.startsWith("/lipsync")) setActiveKey("image-audio");
    else if (p.startsWith("/create")) setActiveKey("create-character");
    else if (p.startsWith("/pricing")) setActiveKey("settings");
    else setActiveKey("dashboard");
  }, [location]);
  const [showCampaignRemixer, setShowCampaignRemixer] = useState(false);

  const handleTryNowClick = () => {
    setTryNowClicked(true);
  };

  if (tryNowClicked) {
    return (
      <div className="flex flex-col h-screen bg-[#121212] text-white font-sans p-8">
        <header className="mb-6">
          <h1 className="text-4xl font-bold text-pink-500">Welcome to the New Experience</h1>
          <p className="text-gray-400 mt-2">Explore the updated UI based on the Figma design.</p>
        </header>
        <main className="flex-1 bg-[#1E1E1E] rounded-lg p-6 shadow-lg overflow-auto">
          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4">New Feature Section</h2>
            <p className="text-gray-300">This is the updated frontend UI after clicking the try now button.</p>
          </section>
          <section>
            <button
              className="mt-auto bg-pink-600 hover:bg-pink-700 text-white font-semibold py-3 px-6 rounded-lg shadow-lg"
              onClick={() => setTryNowClicked(false)}
            >
              Back to Dashboard
            </button>
          </section>
        </main>
      </div>
    );
  }

  return (
    <div className="flex h-screen bg-[#050506] text-white font-sans">
      {/* Sidebar */}
      <aside className="w-64 bg-[#0A0A0C] border-r border-gray-800 flex flex-col p-4">
        <div className="mb-8 flex items-center space-x-2">
          <svg className="w-6 h-6 text-[#FF00E5]" fill="currentColor" viewBox="0 0 24 24">
            <circle cx="12" cy="12" r="10" />
          </svg>
          <span className="font-bold text-lg">Stoira</span>
        </div>

        <nav className="flex flex-col space-y-2 text-gray-400 text-sm">
          <button
            className={`rounded-md py-2 px-4 font-semibold text-white ${activeKey === "dashboard" ? "bg-[#FF00E5] shadow-lg" : ""}`}
            onClick={() => setActiveKey("dashboard")}
          >
            Dashboard
          </button>

          <div>
            <p className="uppercase text-xs mt-4 mb-1">Characters</p>
            <ul className="space-y-1">
              <li className={`pl-2 hover:text-white cursor-pointer ${activeKey === "create-character" ? "text-white" : ""}`}>
                <Link to="/create" className="block" onClick={() => setActiveKey("create-character")}>Create Character</Link>
              </li>
              <li className={`pl-2 hover:text-white cursor-pointer ${activeKey === "dress-up" ? "text-white" : ""}`}>
                <Link to="/create" className="block" onClick={() => setActiveKey("dress-up")}>Dress Up</Link>
              </li>
              <li className={`pl-2 hover:text-white cursor-pointer ${activeKey === "flash-edit" ? "text-white" : ""}`}>
                <Link to="/create" className="block" onClick={() => setActiveKey("flash-edit")}>Flash Edit</Link>
              </li>
              <li className={`pl-2 hover:text-white cursor-pointer ${activeKey === "blend" ? "text-white" : ""}`}>
                <Link to="/create" className="block" onClick={() => setActiveKey("blend")}>Blend</Link>
              </li>
            </ul>
          </div>

          <div>
            <p className="uppercase text-xs mt-4 mb-1">Images</p>
            <ul className="space-y-1">
              <li className={`pl-2 hover:text-white cursor-pointer ${activeKey === "image-generation" ? "text-white" : ""}`}>
                <Link to="/create" className="block" onClick={() => setActiveKey("image-generation")}>Image Generation</Link>
              </li>
            </ul>
          </div>

          <div>
            <p className="uppercase text-xs mt-4 mb-1">Videos</p>
            <ul className="space-y-1">
              <li className={`pl-2 hover:text-white cursor-pointer ${activeKey === "text-to-video" ? "text-white" : ""}`}>
                <Link to="/video" className="block" onClick={() => setActiveKey("text-to-video")}>Text to Video</Link>
              </li>
              <li className={`pl-2 hover:text-white cursor-pointer ${activeKey === "image-to-video" ? "text-white" : ""}`}>
                <Link to="/video" className="block" onClick={() => setActiveKey("image-to-video")}>Image to Video</Link>
              </li>
              <li className={`pl-2 hover:text-white cursor-pointer ${activeKey === "frame-to-frame" ? "text-white" : ""}`}>
                <Link to="/video" className="block" onClick={() => setActiveKey("frame-to-frame")}>Frame to Frame</Link>
              </li>
            </ul>
          </div>

          <div>
            <p className="uppercase text-xs mt-4 mb-1">Lip Sync</p>
            <ul className="space-y-1">
              <li className={`pl-2 hover:text-white cursor-pointer ${activeKey === "image-audio" ? "text-white" : ""}`}>
                <Link to="/lipsync" className="block" onClick={() => setActiveKey("image-audio")}>Image + Audio</Link>
              </li>
              <li className={`pl-2 hover:text-white cursor-pointer ${activeKey === "video-audio" ? "text-white" : ""}`}>
                <Link to="/lipsync" className="block" onClick={() => setActiveKey("video-audio")}>Video + Audio</Link>
              </li>
            </ul>
          </div>

          <div>
            <p className="uppercase text-xs mt-4 mb-1">Motion</p>
            <ul className="space-y-1">
              <li className={`pl-2 hover:text-white cursor-pointer ${activeKey === "motion-transfer" ? "text-white" : ""}`}>
                <Link to="/create" className="block" onClick={() => setActiveKey("motion-transfer")}>Motion Transfer</Link>
              </li>
            </ul>
          </div>

          <div>
            <p className="uppercase text-xs mt-4 mb-1">Campaigns</p>
            <ul className="space-y-1">
              <li className={`pl-2 hover:text-white cursor-pointer ${activeKey === "campaign-remixer" ? "text-white" : ""}`} onClick={() => { setActiveKey("campaign-remixer"); setShowCampaignRemixer(true); }}>Campaign Remixer</li>
            </ul>
          </div>

          <div className="mt-6">
            <p className="uppercase text-xs mt-4 mb-1">Library</p>
            <ul className="space-y-1">
              <li className={`pl-2 hover:text-white cursor-pointer ${activeKey === "my-generations" ? "text-white" : ""}`}>
                <Link to="/generations" className="block" onClick={() => setActiveKey("my-generations")}>My Generations</Link>
              </li>
            </ul>
          </div>

          <div className="mt-auto">
            <ul className="space-y-1">
              <li className={`pl-2 hover:text-white cursor-pointer ${activeKey === "settings" ? "text-white" : ""}`}>
                <Link to="/pricing" className="block" onClick={() => setActiveKey("settings")}>Settings</Link>
              </li>
            </ul>
          </div>
        </nav>
      </aside>

      {/* Main content area */}
      <main className="flex-1 p-8 overflow-auto">
        <CampaignRemixerDialog isOpen={showCampaignRemixer} onOpenChange={(open) => setShowCampaignRemixer(open)} />
        {activeKey === "dashboard" && (
          <div>
            <h1 className="text-3xl font-bold mb-4">Dashboard</h1>
            <p className="text-white/60 mb-6">Overview and quick actions</p>
            <div className="grid grid-cols-3 gap-6">
              <div className="rounded-lg bg-[#0E0E10] p-4">Generations summary</div>
              <div className="rounded-lg bg-[#0E0E10] p-4">Recent activity</div>
              <div className="rounded-lg bg-[#0E0E10] p-4">Account info</div>
            </div>
          </div>
        )}

        {activeKey === "dress-up" && (
          <div>
            <h1 className="text-2xl font-bold mb-4">Dress Up</h1>
            <DressUpEditor />
          </div>
        )}

        {activeKey === "create-character" && (
          <div>
            <h1 className="text-2xl font-bold mb-4">Create Character</h1>
            <p className="text-white/50">Character creation flow goes here.</p>
          </div>
        )}

        {activeKey === "flash-edit" && (
          <div>
            <h1 className="text-2xl font-bold mb-4">Flash Edit</h1>
            <p className="text-white/50">Flash edit tools and options.</p>
          </div>
        )}

        {activeKey === "blend" && (
          <div>
            <h1 className="text-2xl font-bold mb-4">Blend</h1>
            <p className="text-white/50">Blend tool area.</p>
          </div>
        )}

        {activeKey === "image-generation" && (
          <div>
            <h1 className="text-2xl font-bold mb-4">Image Generation</h1>
          </div>
        )}

        {activeKey === "text-to-video" && (
          <div>
            <h1 className="text-2xl font-bold mb-4">Text to Video</h1>
          </div>
        )}

        {activeKey === "image-to-video" && (
          <div>
            <h1 className="text-2xl font-bold mb-4">Image to Video</h1>
          </div>
        )}

        {activeKey === "frame-to-frame" && (
          <div>
            <h1 className="text-2xl font-bold mb-4">Frame to Frame</h1>
          </div>
        )}

        {activeKey === "image-audio" && (
          <div>
            <h1 className="text-2xl font-bold mb-4">Lip Sync — Image + Audio</h1>
          </div>
        )}

        {activeKey === "video-audio" && (
          <div>
            <h1 className="text-2xl font-bold mb-4">Lip Sync — Video + Audio</h1>
          </div>
        )}

        {activeKey === "motion-transfer" && (
          <div>
            <h1 className="text-2xl font-bold mb-4">Motion Transfer</h1>
          </div>
        )}

        {activeKey === "campaign-remixer" && (
          <div>
            <h1 className="text-2xl font-bold mb-4">Campaign Remixer</h1>
            <p className="text-white/50">Launch the Campaign Remixer dialog from here.</p>
          </div>
        )}

        {activeKey === "my-generations" && (
          <div>
            <h1 className="text-2xl font-bold mb-4">My Generations</h1>
          </div>
        )}

        {activeKey === "settings" && (
          <div>
            <h1 className="text-2xl font-bold mb-4">Settings</h1>
          </div>
        )}
      </main>
    </div>
  );
}